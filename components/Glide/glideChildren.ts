const SMOOTHING_MS = 130;
const MAX_FRAME_MS = 50;
const WIDE_SCREEN = 860;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - (1 - clamp(value, 0, 1)) ** 3;

/** Starts the effect and returns a function that stops it. Positions are in screen heights. */
export function glideChildren(container: HTMLElement) {
  const children = [...container.children] as HTMLElement[];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();

  let position = 0;
  let screenWidth = 0;
  let isNear = false;
  let frame = 0;
  let lastTime = 0;

  const scrolledPosition = () => -container.getBoundingClientRect().top / innerHeight;

  function draw() {
    const enterDistance = innerWidth > WIDE_SCREEN ? 0.72 : 0.62;

    for (const child of children) {
      const top = (child.offsetTop - container.offsetTop) / innerHeight - position;
      const middle = top + child.offsetHeight / innerHeight / 2 - 0.5;
      child.style.setProperty("--enter", easeOut((1.02 - top) / enterDistance).toFixed(4));
      child.style.setProperty("--offset", clamp(middle, -1, 1).toFixed(4));
    }
  }

  function step(time: number) {
    const elapsed = Math.min(MAX_FRAME_MS, time - lastTime);
    const target = scrolledPosition();
    const isSettled = Math.abs(target - position) < 0.0005;
    lastTime = time;

    position = isSettled
      ? target
      : position + (target - position) * (1 - Math.exp(-elapsed / SMOOTHING_MS));
    draw();
    frame = isSettled ? 0 : requestAnimationFrame(step);
  }

  function wake() {
    if (frame || !isNear || reducedMotion.matches) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(step);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    screenWidth = innerWidth;
    position = scrolledPosition();

    if (!reducedMotion.matches) return draw();
    for (const child of children) {
      child.style.removeProperty("--enter");
      child.style.removeProperty("--offset");
    }
  }

  // Phones resize when the address bar hides. Keep gliding then, instead of jumping.
  const handleResize = () => (innerWidth === screenWidth ? wake() : reset());

  const observer = new IntersectionObserver(
    ([entry]) => {
      isNear = entry.isIntersecting;
      wake();
    },
    { rootMargin: "60% 0px" },
  );

  observer.observe(container);
  addEventListener("scroll", wake, { passive: true, signal: listeners.signal });
  addEventListener("resize", handleResize, { signal: listeners.signal });
  reducedMotion.addEventListener("change", reset, { signal: listeners.signal });
  reset();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    listeners.abort();
  };
}
