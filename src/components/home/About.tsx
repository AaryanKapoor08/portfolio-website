import { lazy, useEffect, useRef, useState } from 'react';
import Section from '@/components/ui/Section';
import SceneBoundary from '@/components/three/SceneBoundary';
import { useInViewport } from '@/lib/useInViewport';
import midasPoster from '@/assets/midas-poster.webp';

const MidasScene = lazy(() => import('@/components/three/MidasScene'));

const PARAGRAPHS = [
  'I am a third-year Computer Science student at the University of New Brunswick. I lead a research study on whether teams of AI agents help small, locally run language models write better code.',
  'I build full-stack and backend software in TypeScript, Java and Python. My hackathon awards are Best Student Team at Anthropic Halifax, winner at Google Developer Groups, and 2nd place at SnapTrade.',
];

// Word-by-word fade-in. Continuous stagger across both paragraphs reads as one
// flowing reveal; baseIndex keeps the delay running between paragraphs.
const WordReveal = ({ text, start, baseIndex }: { text: string; start: boolean; baseIndex: number }) => (
  <>
    {text.split(' ').map((word, i) => (
      <span
        key={i}
        style={{ transitionDelay: `${(baseIndex + i) * 10}ms` }}
        className={`inline-block transition-all duration-300 ease-out ${
          start ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        {word}&nbsp;
      </span>
    ))}
  </>
);

export default function About() {
  const caseRef = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const active = useInViewport(caseRef, '100px');

  // Load Midas right after the first paint, long before anyone scrolls here.
  // He draws one frame (which uploads his textures and compiles his shaders)
  // and then stays paused, so he is ready to move the moment he is reached.
  useEffect(() => {
    let timer: number;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setMounted(true), 0);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  // Fire the shoot once, as soon as he is on screen.
  // Deliberately NOT gated on prefers-reduced-motion: Windows reports
  // "reduce" whenever the OS "Animation effects" toggle is off (a common,
  // often unintentional state), which silently disabled the showcase — and
  // the shot is this section's core content, not decoration.
  useEffect(() => {
    if (!caseRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          setPlay(true);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(caseRef.current);
    return () => io.disconnect();
  }, []);

  // Safety net: if WebGL never loads (old phone, blocked GPU), the shot never
  // fires — still reveal the copy shortly after the stage comes into view.
  useEffect(() => {
    if (!play) return;
    const t = window.setTimeout(() => setRevealed(true), 1000);
    return () => window.clearTimeout(t);
  }, [play]);

  return (
    <Section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[hsl(45_90%_88%)] via-[hsl(245_70%_86%)] to-[hsl(205_75%_85%)] dark:from-[hsl(40_45%_16%)] dark:via-[hsl(245_30%_10%)] dark:to-[hsl(222_30%_6%)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,hsl(265_85%_70%/0.22),transparent_62%)] dark:bg-[radial-gradient(circle_at_50%_42%,hsl(45_85%_55%/0.16),transparent_62%)]" />
      {/* Phones stack heading → Midas → copy, so the shot plays before the
          text it reveals; md+ puts Midas in its own column beside both. */}
      <div className="relative grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-12 md:gap-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white font-title md:col-start-1 md:row-start-1 md:self-end">
          About Me
        </h2>
        <div ref={caseRef} className="touch-scroll-y group relative aspect-[4/5.6] cursor-grab active:cursor-grabbing md:col-start-2 md:row-span-2 md:row-start-1">
          <div className="absolute inset-0">
            {/* Soft shadow under his feet. */}
            <div className="absolute left-[12%] top-[82%] h-[13%] w-[76%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.18),transparent)]" />
            {/* A still of the first frame, shown until the 3D scene takes over. */}
            {!ready && <img src={midasPoster} alt="" className="absolute inset-0 h-full w-full" />}
            {(mounted || active) && (
              <SceneBoundary>
                <MidasScene
                  active={active}
                  play={play}
                  onShot={() => setRevealed(true)}
                  onReady={() => setReady(true)}
                />
              </SceneBoundary>
            )}
          </div>
          <span className="pointer-events-none absolute right-6 -top-6 text-right text-[11px] font-medium uppercase tracking-[0.15em] text-black/70 dark:text-white/70">
            Midas · drag to spin
          </span>
        </div>
        <div className="space-y-6 md:col-start-1 md:row-start-2 md:self-start">
          <p className="text-lg text-black dark:text-white leading-relaxed">
            <WordReveal text={PARAGRAPHS[0]} start={revealed} baseIndex={0} />
          </p>
          <p className="text-lg text-black dark:text-white leading-relaxed">
            <WordReveal
              text={PARAGRAPHS[1]}
              start={revealed}
              baseIndex={PARAGRAPHS[0].split(' ').length}
            />
          </p>
        </div>
      </div>
    </Section>
  );
}
