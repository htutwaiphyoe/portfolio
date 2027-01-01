"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import Icon from "@/components/Icon";
import { skills } from "@/content/skills";
import { animateHero } from "./animateHero";
import styles from "./styles.module.css";

const tagline = (
  <p className={styles.tagline}>
    <b>Senior Product Engineer</b>
    Accessibility Advocate, Tech Speaker
  </p>
);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => animateHero(ref.current!), []);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.layer} data-keep-clear>
        <h1>Htut Wai Phyo</h1>
        {tagline}
      </div>

      <div className={`${styles.layer} ${styles.spotlight}`} aria-hidden="true">
        <p>Ehipassiko</p>
        {tagline}
      </div>

      <ul aria-label="Technologies I work with">
        {skills.map(({ name, icon, color, iconSize, depth }) => (
          <li
            key={name}
            title={name}
            className={styles.tile}
            data-depth={depth}
            style={{ "--brand": color, "--icon-size": iconSize } as CSSProperties}
          >
            <span className="visually-hidden">{name}</span>
            <Icon src={icon} className={styles.icon} />
          </li>
        ))}
      </ul>
    </section>
  );
}
