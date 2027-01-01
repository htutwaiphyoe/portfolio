"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";

const NO_HOVER = "(hover: none), (max-width: 860px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Sets data-active once half the link is on screen, until it has left the screen again. */
function activateInView(link: HTMLElement) {
  const isCalm = matchMedia(REDUCED_MOTION).matches;
  const observer = new IntersectionObserver(
    ([{ isIntersecting, intersectionRatio }]) => {
      if (isCalm || intersectionRatio >= 0.5) link.dataset.active = "";
      else if (!isIntersecting) delete link.dataset.active;
    },
    { threshold: [0, 0.5] },
  );
  observer.observe(link);

  return () => {
    observer.disconnect();
    delete link.dataset.active;
  };
}

/**
 * A link that opens in a new tab and shows more on hover. Where there is no hover, scrolling
 * to it plays the same effect: it gets data-active, to style like :hover.
 */
export default function ShowcaseLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current!;
    const noHover = matchMedia(NO_HOVER);
    let stop: (() => void) | undefined;

    function update() {
      stop?.();
      stop = noHover.matches ? activateInView(link) : undefined;
    }

    update();
    noHover.addEventListener("change", update);
    return () => {
      stop?.();
      noHover.removeEventListener("change", update);
    };
  }, []);

  return <a ref={ref} target="_blank" rel="noreferrer" {...props} />;
}
