/** Where the middle of the element is when it starts and finishes, in screen heights. */
const START = 0.8;
const END = 0.35;
/** The element opens first, and the scene inside starts while it is still opening. */
const OPENED_AT = 0.4;
const SCENE_STARTS_AT = 0.25;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const endTimeOf = ({ effect }: Animation) => Number(effect!.getComputedTiming().endTime);

/**
 * Sets an attribute on an element, and plays the CSS transitions and animations this starts
 * forwards and backwards with the scroll position. Returns a function that undoes it.
 */
export function playOnScroll(element: HTMLElement, attribute: string) {
  // The browser only creates transitions from styles it has already worked out
  element.getAnimations({ subtree: true });
  element.toggleAttribute(attribute, true);

  const effects = element.getAnimations({ subtree: true });
  const transitions = effects.filter((effect) => effect instanceof CSSTransition);
  const scene = effects.filter((effect) => effect instanceof CSSAnimation);
  const sceneLength = Math.max(...scene.map(endTimeOf));
  const listeners = new AbortController();
  let frame = 0;

  function draw() {
    const { top, height } = element.getBoundingClientRect();
    const middle = (top + height / 2) / innerHeight;
    const progress = clamp((START - middle) / (START - END));
    const opened = clamp(progress / OPENED_AT);
    const played = clamp((progress - SCENE_STARTS_AT) / (1 - SCENE_STARTS_AT));

    for (const transition of transitions) transition.currentTime = opened * endTimeOf(transition);
    for (const animation of scene) animation.currentTime = played * sceneLength;
    frame = 0;
  }

  function requestDraw() {
    frame ||= requestAnimationFrame(draw);
  }

  for (const effect of effects) effect.pause();
  draw();
  addEventListener("scroll", requestDraw, { passive: true, signal: listeners.signal });
  addEventListener("resize", requestDraw, { signal: listeners.signal });

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    element.toggleAttribute(attribute, false);
    for (const effect of effects) effect.cancel();
  };
}
