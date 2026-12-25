import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import CompileFirst from './CompileFirst';
import MidasLoadout from './MidasLoadout';

/**
 * Showcase stage for Midas. Procedural Lightformer environment (no CDN) keeps
 * the gold reading; drag to spin him. He faces the viewer straight-on (the
 * model ships facing +Z, toward the camera).
 */
interface MidasSceneProps {
  /** Animate continuously. When false, only the first frame is drawn. */
  active: boolean;
  play?: boolean;
  onShot?: () => void;
  onReady?: () => void;
}

export default function MidasScene({ active, play = false, onShot, onReady }: MidasSceneProps) {
  // Always render at 1.75x-2x: below that the gold looks pixelated on ordinary
  // monitors, above it phones draw over twice the pixels for no visible gain.
  const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.75), 2);
  const targetSize = 3.4;

  const [compiled, setCompiled] = useState(false);

  return (
    <Canvas
      frameloop={!compiled ? 'never' : active ? 'always' : 'demand'}
      dpr={dpr}
      shadows
      camera={{ position: [0, 0.15, 6.6], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 7, 4]} intensity={1.7} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} />
        <spotLight position={[-4, 6, 3]} intensity={0.8} color="#ffe9a8" angle={0.7} penumbra={0.7} />

        <MidasLoadout targetSize={targetSize} play={play} onShot={onShot} onReady={onReady} />

        <ContactShadows position={[0, -targetSize / 2 - 0.02, 0]} opacity={0.55} scale={targetSize * 3} blur={2.8} far={3} resolution={512} frames={1} />

        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.4} position={[0, 4, -3]} scale={[8, 6, 1]} color="#fff3d6" />
          <Lightformer intensity={1.5} position={[-5, 1, 2]} scale={[4, 6, 1]} color="#ffffff" />
          <Lightformer intensity={1.3} position={[5, 2, 2]} scale={[4, 6, 1]} color="#ffd98a" />
          <Lightformer intensity={0.8} position={[0, -3, 1]} scale={[6, 3, 1]} color="#caa24a" />
        </Environment>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={false}
          target={[0, 0, 0]}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.95}
        />

        <CompileFirst onCompiled={() => setCompiled(true)} />
      </Suspense>
    </Canvas>
  );
}
