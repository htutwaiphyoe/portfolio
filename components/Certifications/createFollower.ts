type Point = { x: number; y: number };

export type Follower = ReturnType<typeof createFollower>;

const SMOOTHING_MS = 100;
const MAX_FRAME_MS = 50;
const ALMOST_HIDDEN = 0.01;

/** Makes a fixed element grow in, glide after a moving point, and shrink away again. */
export function createFollower(element: HTMLElement) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const position = { x: 0, y: 0 };
  let getTarget: (() => Point) | null = null;
  let scale = 0;
  let frame = 0;
  let lastTime = 0;

  function step(time: number) {
    const elapsed = Math.min(MAX_FRAME_MS, time - lastTime);
    const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / SMOOTHING_MS);
    lastTime = time;

    if (getTarget) {
      const target = getTarget();
      if (scale < ALMOST_HIDDEN) Object.assign(position, target);
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
    }

    scale += ((getTarget ? 1 : 0) - scale) * ease;
    if (!getTarget && scale < ALMOST_HIDDEN) scale = 0;
    draw();
    frame = scale ? requestAnimationFrame(step) : 0;
  }

  function draw() {
    const left = position.x - element.offsetWidth / 2;
    const top = position.y - element.offsetHeight / 2;
    element.style.visibility = scale ? "visible" : "hidden";
    element.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
  }

  function wake() {
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(step);
  }

  return {
    follow(target: () => Point) {
      getTarget = target;
      wake();
    },
    hide() {
      getTarget = null;
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
