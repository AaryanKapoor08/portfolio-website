/**
 * Runs `task` once the page has loaded, `delay` ms have passed and the browser
 * is idle. Returns a cancel function.
 */
export function whenIdle(task: () => void, delay = 0) {
  let cancelled = false;
  const run = () => {
    if (!cancelled) task();
  };
  const whenQuiet = () => {
    // Safari has no requestIdleCallback.
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 });
    else globalThis.setTimeout(run, 200);
  };
  const schedule = () => globalThis.setTimeout(whenQuiet, delay);
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener('load', schedule);
  };
}
