"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";
import { playOnScroll } from "./playOnScroll";

const NO_HOVER = "(hover: none), (max-width: 860px)";

/**
 * A link that opens in a new tab and shows more on hover. Where there is no hover it gets
 * data-active, to always show everything, and its animations follow the scroll position.
 */
export default function ShowcaseLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current!;
    const noHover = matchMedia(NO_HOVER);
    let stop: (() => void) | undefined;

    function update() {
      stop?.();
      link.toggleAttribute("data-active", noHover.matches);
      stop = noHover.matches ? playOnScroll(link) : undefined;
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
