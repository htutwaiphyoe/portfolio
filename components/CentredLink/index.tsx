"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";

const NO_HOVER = "(hover: none), (max-width: 860px)";

/**
 * A link that opens in a new tab. Touch screens cannot hover, so there it gets
 * data-centred while it is in the middle of the screen, to style like :hover.
 */
export default function CentredLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current!;
    const noHover = matchMedia(NO_HOVER);

    const observer = new IntersectionObserver(
      ([entry]) => link.toggleAttribute("data-centred", entry.isIntersecting && noHover.matches),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(link);
    return () => observer.disconnect();
  }, []);

  return <a ref={ref} target="_blank" rel="noreferrer" {...props} />;
}
