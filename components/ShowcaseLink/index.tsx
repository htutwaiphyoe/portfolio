"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";

const NO_HOVER = "(hover: none), (max-width: 860px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PLAY_MS = 4500;
const REST_MS = 2000;

/**
 * A link that opens in a new tab and shows more on hover. Where there is no hover it gets
 * data-active, to always show everything, and data-playing comes and goes while it is on
 * screen, to replay its animation.
 */
export default function ShowcaseLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current!;
    const noHover = matchMedia(NO_HOVER);
    const reducedMotion = matchMedia(REDUCED_MOTION);
    let isOnScreen = false;
    let timer = 0;

    function play() {
      link.toggleAttribute("data-playing", true);
      timer = window.setTimeout(rest, PLAY_MS);
    }

    function rest() {
      link.toggleAttribute("data-playing", false);
      timer = window.setTimeout(play, REST_MS);
    }

    function update() {
      clearTimeout(timer);
      link.toggleAttribute("data-active", noHover.matches);
      link.toggleAttribute("data-playing", false);
      if (isOnScreen && noHover.matches && !reducedMotion.matches) play();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isOnScreen = entry.isIntersecting;
        update();
      },
      { rootMargin: "-25% 0px" },
    );
    observer.observe(link);
    noHover.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      noHover.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return <a ref={ref} target="_blank" rel="noreferrer" {...props} />;
}
