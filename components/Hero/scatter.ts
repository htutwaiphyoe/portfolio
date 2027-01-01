type Box = { left: number; top: number; right: number; bottom: number };
type Circle = { x: number; y: number; radius: number };

const MAX_TRIES = 600;
const CANDIDATES = 14;
const EDGE_GAP = 16;
const TEXT_GAP = 22;
const MENU_HEIGHT = 84;
const BOTTOM_GAP = 26;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Gives each tile a random place, clear of the menu, the text and the edges.
 * Of several random places it takes the one furthest from the other tiles.
 */
export function scatter(tiles: HTMLElement[], area: HTMLElement, textBoxes: Box[]) {
  const placed: Circle[] = [];

  for (const tile of tiles) {
    const size = tile.offsetWidth;
    const place = findPlace(size, area, textBoxes, placed);
    placed.push({ x: place.left + size / 2, y: place.top + size / 2, radius: size / 2 });
    tile.style.left = `${place.left}px`;
    tile.style.top = `${place.top}px`;
  }
}

function findPlace(size: number, area: HTMLElement, textBoxes: Box[], placed: Circle[]) {
  let best = { left: EDGE_GAP, top: MENU_HEIGHT };
  let bestDistance = -Infinity;
  let candidates = 0;

  for (let tries = 0; tries < MAX_TRIES && candidates < CANDIDATES; tries++) {
    const left = randomBetween(EDGE_GAP, area.clientWidth - size - EDGE_GAP);
    const top = randomBetween(MENU_HEIGHT, area.clientHeight - size - BOTTOM_GAP);
    if (textBoxes.some((box) => touches(box, left, top, size))) continue;

    candidates++;
    const distance = distanceToNearest(placed, left + size / 2, top + size / 2);
    if (distance > bestDistance) {
      bestDistance = distance;
      best = { left, top };
    }
  }
  return best;
}

const touches = (box: Box, left: number, top: number, size: number) =>
  left + size + TEXT_GAP > box.left &&
  left - TEXT_GAP < box.right &&
  top + size + TEXT_GAP > box.top &&
  top - TEXT_GAP < box.bottom;

const distanceToNearest = (circles: Circle[], x: number, y: number) =>
  Math.min(...circles.map((circle) => Math.hypot(circle.x - x, circle.y - y) - circle.radius), 1e4);
