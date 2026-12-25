import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import midasUrl from '@/assets/models/midas.glb?url';

useGLTF.preload(midasUrl, false);

// Shoot timeline (seconds from trigger). The arm blends additively on top of
// the idle, fires at SHOOT_AT, then lowers back to idle.
const RAISE_END = 0.4;
const SHOOT_AT = 0.45;
const LOWER_START = 0.9;
const LOWER_END = 1.5;

// Aim-pose euler offsets (radians) added to the left arm bones — this is the
// visual tuning knob, bone local axes aren't predictable from the rig. Tune
// these against the rendered result, don't trust the numbers blind.
const AIM_UPPER = new THREE.Euler(0, 0, -1.15);
const AIM_LOWER_Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.35));

const easeInOut = (t: number) => t * t * (3 - 2 * t);

// Scratch objects reused each frame to avoid per-frame allocations.
const _targetQ = new THREE.Quaternion();
const _offsetQ = new THREE.Quaternion();
const _upperE = new THREE.Euler();

// Apply a fixed local-space rotation `offset` on top of `baseQ` (the idle pose
// snapshotted once when the sequence started), eased in by `blend`. Composing
// via quaternion multiply + slerp makes the result gimbal-safe and shortest-arc.
// Critically, we slerp from the captured `baseQ`, never from the bone's live
// quaternion: reading the bone back each frame would compound `offset` onto our
// own previous output whenever the mixer hasn't reset the bone first, spinning
// the arm through several full turns (the "rotates the other way" bug).
function applyAim(bone: THREE.Object3D, baseQ: THREE.Quaternion, offset: THREE.Quaternion, blend: number) {
  _targetQ.copy(baseQ).multiply(offset);
  bone.quaternion.copy(baseQ).slerp(_targetQ, blend);
}

interface MidasLoadoutProps {
  targetSize?: number;
  /** When true, runs the raise-aim-shoot sequence once. */
  play?: boolean;
  /** Fired once at the shoot frame (muzzle flash) — drives the text reveal. */
  onShot?: () => void;
  /** Fired once when the first frame has been drawn. */
  onReady?: () => void;
}

/**
 * Midas (rigged) standing in his idle pose, holding his default gold pistol.
 * Centred and height-normalized so he drops cleanly into the showcase stage.
 */
export default function MidasLoadout({ targetSize = 3.4, play = false, onShot, onReady }: MidasLoadoutProps) {
  const { scene, animations } = useGLTF(midasUrl, false);
  const gl = useThree((s) => s.gl);
  const root = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, root);

  // Bones and muzzle flash resolved once the rig is in the graph.
  const upperarmL = useRef<THREE.Object3D | null>(null);
  const lowerarmL = useRef<THREE.Object3D | null>(null);
  const flash = useRef<THREE.PointLight | null>(null);
  // Idle pose captured once at sequence start; the aim slerps from these.
  const upperBaseQ = useRef(new THREE.Quaternion());
  const lowerBaseQ = useRef(new THREE.Quaternion());

  // Sequence clock state.
  const elapsed = useRef<number | null>(null);
  const ready = useRef(false);
  const fired = useRef(false);

  // Enable shadows and keep the high-res textures crisp: GLB textures import
  // with anisotropy = 1, which makes detailed maps look blurry/pixelated at
  // grazing angles. Raise it on every map.
  useEffect(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      mats.forEach((mat) => {
        const std = mat as THREE.MeshStandardMaterial;
        [std.map, std.normalMap, std.roughnessMap, std.metalnessMap, std.emissiveMap, std.aoMap].forEach((t) => {
          if (t && t.anisotropy !== maxAniso) {
            t.anisotropy = maxAniso;
            t.needsUpdate = true;
          }
        });
      });
    });
  }, [scene, gl]);

  // Grab the left-arm bones and hang a muzzle-flash light off the pistol.
  useEffect(() => {
    scene.traverse((o) => {
      if (!upperarmL.current && /^upperarm_l/.test(o.name)) upperarmL.current = o;
      if (!lowerarmL.current && /^lowerarm_l/.test(o.name)) lowerarmL.current = o;
      if (!flash.current && /^pistol_l/.test(o.name)) {
        const light = new THREE.PointLight(0xffd070, 0, 4, 2);
        o.add(light);
        flash.current = light;
      }
    });
  }, [scene]);

  // Play the idle so he's posed and alive.
  useEffect(() => {
    const action = Object.values(actions)[0];
    if (!action) return;
    action.reset().play();
    return () => void action.stop();
  }, [actions]);

  // Centre the whole rig at the origin and normalize its height.
  const fit = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    return { scale: targetSize / (Math.max(size.x, size.y, size.z) || 1), center };
  }, [scene, targetSize]);

  // Registered after useAnimations' mixer frame, so these bone offsets layer on
  // top of the idle pose for this frame rather than being overwritten.
  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true;
      // Next frame: this one is drawn after the useFrame callbacks.
      requestAnimationFrame(() => onReady?.());
    }
    if (!play) return;
    if (elapsed.current === null) {
      // Freeze the clean idle pose now (mixer has posed it for this frame),
      // so the raise always slerps from a fixed base and can't accumulate.
      elapsed.current = 0;
      if (upperarmL.current) upperBaseQ.current.copy(upperarmL.current.quaternion);
      if (lowerarmL.current) lowerBaseQ.current.copy(lowerarmL.current.quaternion);
    }
    // Clamped so a slow frame can't skip the shot.
    elapsed.current += Math.min(delta, 0.05);
    const t = elapsed.current;
    if (t >= LOWER_END) return;

    const blend =
      t < RAISE_END ? easeInOut(t / RAISE_END)
      : t < LOWER_START ? 1
      : 1 - easeInOut((t - LOWER_START) / (LOWER_END - LOWER_START));

    // Recoil kick + muzzle flash around the shoot frame.
    const sinceShot = t - SHOOT_AT;
    const recoil = sinceShot >= 0 && sinceShot < 0.25 ? (1 - sinceShot / 0.25) * 0.4 : 0;
    if (flash.current) {
      flash.current.intensity = sinceShot >= 0 && sinceShot < 0.12 ? (1 - sinceShot / 0.12) * 6 : 0;
    }
    if (!fired.current && t >= SHOOT_AT) {
      fired.current = true;
      onShot?.();
    }

    if (upperarmL.current) {
      _upperE.set(AIM_UPPER.x, AIM_UPPER.y, AIM_UPPER.z - recoil);
      applyAim(upperarmL.current, upperBaseQ.current, _offsetQ.setFromEuler(_upperE), blend);
    }
    if (lowerarmL.current) applyAim(lowerarmL.current, lowerBaseQ.current, AIM_LOWER_Q, blend);
  });

  return (
    <group ref={root}>
      <group
        scale={fit.scale}
        position={[-fit.center.x * fit.scale, -fit.center.y * fit.scale, -fit.center.z * fit.scale]}
      >
        <primitive object={scene} />
      </group>
    </group>
  );
}
