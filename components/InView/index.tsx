"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";

/**
 * Marks its content with data-in-view="false", then "true" once it is scrolled to.
 * Without JavaScript the attribute is never set, so the content simply shows.
 */
export default function InView(props: ComponentPropsWithoutRef<"span">) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current!;
    element.dataset.inView = "false";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.inView = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} {...props} />;
}
