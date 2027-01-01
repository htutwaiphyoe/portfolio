/** Where the middle of the element is when its animations start and end, in screen heights. */
const START = 0.95;
const END = 0.5;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Plays the CSS animations inside an element forwards and backwards with the scroll position.
 * Returns a function that stops following the scroll.
 */
export function playOnScroll(element: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const animations = element
    .getAnimations({ subtree: true })
    .filter((animation) => animation instanceof CSSAnimation);
  const length = Math.max(
    ...animations.map(({ effect }) => Number(effect!.getComputedTiming().endTime)),
  );
  const listeners = new AbortController();
  let frame = 0;

  function draw() {
    const { top, height } = element.getBoundingClientRect();
    const middle = (top + height / 2) / innerHeight;
    const progress = clamp((START - middle) / (START - END));
    for (const animation of animations) animation.currentTime = progress * length;
    frame = 0;
  }

  function requestDraw() {
    frame ||= requestAnimationFrame(draw);
  }

  for (const animation of animations) animation.pause();
  draw();
  addEventListener("scroll", requestDraw, { passive: true, signal: listeners.signal });
  addEventListener("resize", requestDraw, { signal: listeners.signal });

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
  };
}
