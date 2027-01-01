import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import styles from "./styles.module.css";

type IconProps = {
  src: StaticImageData;
  className?: string;
  style?: CSSProperties;
};

/** A decorative icon drawn in the current text colour. */
export default function Icon({ src, className = "", style }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon} ${className}`}
      style={{ ...style, maskImage: `url("${src.src}")` }}
    />
  );
}
