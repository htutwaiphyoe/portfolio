"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { glideChildren } from "./glideChildren";

type GlideProps = {
  as?: "ul" | "div";
  className?: string;
  children: ReactNode;
};

/**
 * Lets CSS move each child along with a smoothed scroll position:
 * --enter goes from 0 to 1 as the child comes in from below, and
 * --offset from 1 to -1 as it passes, with 0 in the middle of the screen.
 */
export default function Glide({ as: Tag = "div", className, children }: GlideProps) {
  const ref = useRef<HTMLUListElement & HTMLDivElement>(null);

  useEffect(() => glideChildren(ref.current!), []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
