import { scatter } from "./scatter";

type Tile = {
  element: HTMLElement;
  depth: number;
  tilt: number;
  phase: number;
  speed: number;
  /** How far it has been dragged or thrown from its place. */
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  /** The gentle floating on top of that. */
  floatX: number;
  floatY: number;
};

const FRICTION = 0.95;
const BOUNCE = -0.7;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Matches the circle size in the stylesheet. */
const spotlightRadius = () => clamp(innerWidth * 0.14, 70, 120);

const createTile = (element: HTMLElement): Tile => ({
  element,
  depth: Number(element.dataset.depth),
  tilt: Math.random() * 24 - 12,
  phase: Math.random() * Math.PI * 2,
  speed: 0.5 + Math.random() * 0.5,
  x: 0,
  y: 0,
  velocityX: 0,
  velocityY: 0,
  floatX: 0,
  floatY: 0,
});

/** Starts the spotlight and the floating tiles, and returns a function that stops them. */
export function animateHero(hero: HTMLElement) {
  const tiles = [...hero.querySelectorAll<HTMLElement>("[data-depth]")].map(createTile);
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noHover = matchMedia("(hover: none), (max-width: 860px)");
  const listeners = new AbortController();
  const { signal } = listeners;

  // Positions of the spotlight go from 0 to 1 across the hero
  const spotlight = { x: 0.8, y: 0.7 };
  const target = { x: 0.8, y: 0.7 };
  let followsPointer = false;
  let dragged: { tile: Tile; x: number; y: number } | null = null;
  let isVisible = true;
  let heroWidth = 0;
  let frame = 0;

  function placeTiles() {
    const origin = hero.getBoundingClientRect();
    const textBoxes = [...hero.querySelectorAll("[data-keep-clear] > *")].map((text) => {
      const box = text.getBoundingClientRect();
      return {
        left: box.left - origin.left,
        top: box.top - origin.top,
        right: box.right - origin.left,
        bottom: box.bottom - origin.top,
      };
    });

    for (const tile of tiles) tile.x = tile.y = tile.velocityX = tile.velocityY = 0;
    scatter(tiles.map(({ element }) => element), hero, textBoxes);
    hero.dataset.ready = "";
    wake();
  }

  function moveSpotlight(seconds: number) {
    if (!followsPointer && !isCalm) {
      target.x = 0.5 + 0.34 * Math.cos(seconds * 0.45);
      target.y = 0.52 + 0.27 * Math.sin(seconds * 0.9);
    }
    const ease = isCalm ? 1 : followsPointer ? 0.2 : 0.05;
    spotlight.x += (target.x - spotlight.x) * ease;
    spotlight.y += (target.y - spotlight.y) * ease;
    hero.style.setProperty("--spotlight-x", `${spotlight.x * 100}%`);
    hero.style.setProperty("--spotlight-y", `${spotlight.y * 100}%`);
  }

  function float(tile: Tile, seconds: number) {
    if (isCalm) return;
    const wave = seconds * tile.speed;
    const targetX = (0.5 - spotlight.x) * tile.depth + Math.cos(wave + tile.phase) * 10;
    const targetY = (0.5 - spotlight.y) * tile.depth + Math.sin(wave * 1.3 + tile.phase) * 16;
    tile.floatX += (targetX - tile.floatX) * 0.09;
    tile.floatY += (targetY - tile.floatY) * 0.09;
  }

  /** Lets a thrown tile slide on and bounce off the edges. */
  function slide(tile: Tile) {
    const { offsetLeft, offsetTop, offsetWidth: size } = tile.element;
    tile.x += tile.velocityX;
    tile.y += tile.velocityY;
    tile.velocityX *= FRICTION;
    tile.velocityY *= FRICTION;

    const insideX = clamp(tile.x, -offsetLeft, hero.clientWidth - size - offsetLeft);
    const insideY = clamp(tile.y, -offsetTop, hero.clientHeight - size - offsetTop);
    if (insideX !== tile.x) tile.velocityX *= BOUNCE;
    if (insideY !== tile.y) tile.velocityY *= BOUNCE;
    tile.x = insideX;
    tile.y = insideY;
  }

  function draw(tile: Tile, seconds: number) {
    const { element, tilt, speed, phase, velocityX } = tile;
    const x = tile.x + tile.floatX;
    const y = tile.y + tile.floatY;
    const sway = isCalm ? 0 : Math.sin(seconds * speed + phase) * 5;
    element.style.transform = `translate(${x}px, ${y}px) rotate(${tilt + sway + velocityX * 0.4}deg)`;

    const half = element.offsetWidth / 2;
    const distance = Math.hypot(
      element.offsetLeft + half + x - spotlight.x * hero.clientWidth,
      element.offsetTop + half + y - spotlight.y * hero.clientHeight,
    );
    element.toggleAttribute("data-lit", distance < spotlightRadius() + half * 0.6);
  }

  function step(time: number) {
    const seconds = time / 1000;
    frame = 0;
    moveSpotlight(seconds);
    for (const tile of tiles) {
      float(tile, seconds);
      if (tile !== dragged?.tile) slide(tile);
      draw(tile, seconds);
    }
    if (!isCalm) wake();
  }

  function wake() {
    if (!frame && isVisible) frame = requestAnimationFrame(step);
  }

  function handlePointerMove({ clientX, clientY }: PointerEvent) {
    // Without hover the spotlight keeps to its own path
    followsPointer = !noHover.matches;
    if (followsPointer) {
      const box = hero.getBoundingClientRect();
      target.x = (clientX - box.left) / box.width;
      target.y = (clientY - box.top) / box.height;
    }
    if (dragged) drag(dragged, clientX, clientY);
    wake();
  }

  function drag(grip: NonNullable<typeof dragged>, x: number, y: number) {
    const { tile } = grip;
    tile.x += x - grip.x;
    tile.y += y - grip.y;
    if (!isCalm) {
      tile.velocityX = (tile.velocityX + x - grip.x) / 2;
      tile.velocityY = (tile.velocityY + y - grip.y) / 2;
    }
    grip.x = x;
    grip.y = y;
  }

  const release = () => {
    dragged = null;
  };

  for (const tile of tiles) {
    tile.element.addEventListener(
      "pointerdown",
      ({ pointerId, clientX, clientY }) => {
        tile.element.setPointerCapture(pointerId);
        tile.velocityX = tile.velocityY = 0;
        dragged = { tile, x: clientX, y: clientY };
      },
      { signal },
    );
    tile.element.addEventListener("pointerup", release, { signal });
    tile.element.addEventListener("pointercancel", release, { signal });
  }

  hero.addEventListener("pointermove", handlePointerMove, { signal });
  hero.addEventListener("pointerleave", () => (followsPointer = false), { signal });

  // Only a new width needs new places: phones change height when the address bar hides
  const resizeObserver = new ResizeObserver(() => {
    if (hero.clientWidth === heroWidth) return;
    heroWidth = hero.clientWidth;
    placeTiles();
  });
  resizeObserver.observe(hero);

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    wake();
  });
  visibilityObserver.observe(hero);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    listeners.abort();
  };
}
