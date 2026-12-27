import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

/**
 * Compiles the scene's shaders in the background, then calls `onCompiled`.
 * Keep the canvas on frameloop="never" until then: drawing earlier makes the
 * browser wait for the compile and freezes the page. Place it last in the
 * scene, so everything it has to compile is already there.
 */
export default function CompileFirst({ onCompiled }: { onCompiled: () => void }) {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    let cancelled = false;
    // The check makes the browser wait for each shader; only useful in development.
    gl.debug.checkShaderErrors = import.meta.env.DEV;
    const done = () => {
      if (!cancelled) onCompiled();
    };
    gl.compileAsync(scene, camera).then(done, done);
    return () => {
      cancelled = true;
    };
    // Compile once, when the scene has mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
