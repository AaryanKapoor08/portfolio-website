import { lazy, useEffect, useRef, useState } from 'react';
import SceneBoundary from './SceneBoundary';
import { useInViewport } from '@/lib/useInViewport';
import { whenIdle } from '@/lib/whenIdle';

const HeroScene = lazy(() => import('./HeroScene'));

/**
 * Mounts the WebGL hero scene once the page itself has loaded, and only
 * animates it while the hero is on screen.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const active = useInViewport(ref);

  useEffect(() => {
    // Skip the hero scene on phones only (portrait or landscape): the blocks
    // crowd the headline and it costs battery. (We intentionally still show it
    // for reduced-motion users — the 3D is the whole point of this site.)
    if (window.matchMedia('(max-width: 767px), (max-height: 500px)').matches) return;
    return whenIdle(() => setEnabled(true));
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_84%,transparent)]"
    >
      {enabled && (
        <SceneBoundary>
          <HeroScene active={active} />
        </SceneBoundary>
      )}
    </div>
  );
}
