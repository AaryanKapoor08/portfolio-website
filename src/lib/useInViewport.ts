import { useEffect, useState, type RefObject } from 'react';

/** True while `ref` is within `rootMargin` of the viewport. */
export function useInViewport(ref: RefObject<Element>, rootMargin = '0px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

/** Like useInViewport, but stays true once it has been true. */
export function useNearViewport(ref: RefObject<Element>, rootMargin: string) {
  const inView = useInViewport(ref, rootMargin);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (inView) setNear(true);
  }, [inView]);
  return near;
}
