"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";
import { playOnScroll } from "./playOnScroll";

const NO_HOVER = "(hover: none), (max-width: 860px)";

/**
 * A link that opens in a new tab and shows more on hover. Where there is no hover, scrolling
 * plays the same effect: it gets data-active, to style like :hover.
 */
export default function ShowcaseLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current!;
    const noHover = matchMedia(NO_HOVER);
    let stop: (() => void) | undefined;

    function update() {
      stop?.();
      stop = noHover.matches ? playOnScroll(link, "data-active") : undefined;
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
