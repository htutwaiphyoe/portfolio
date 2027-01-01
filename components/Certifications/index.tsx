"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Glide from "@/components/Glide";
import Icon from "@/components/Icon";
import { certifications } from "@/content/certifications";
import arrow from "@/images/icons/arrow-bold.svg";
import { createFollower, type Follower } from "./createFollower";
import styles from "./styles.module.css";

/** Where the circle sits when a link is reached with the keyboard. */
function besideTitle(link: HTMLElement) {
  const box = link.getBoundingClientRect();
  return { x: box.left + box.width * 0.9, y: box.top + box.height / 2 };
}

export default function Certifications() {
  const circleRef = useRef<HTMLDivElement>(null);
  const follower = useRef<Follower>(null);
  const [shownIndex, setShownIndex] = useState(0);

  useEffect(() => {
    follower.current = createFollower(circleRef.current!);
    return follower.current.stop;
  }, []);

  return (
    <section id="certifications" className={styles.certifications}>
      <h2>Proudest certifications so far</h2>

      <Glide as="ul" className={styles.list}>
        {certifications.map(({ title, issuer, href }, index) => (
          <li key={title}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              onPointerMove={({ pointerType, clientX, clientY }) => {
                if (pointerType !== "mouse") return;
                setShownIndex(index);
                follower.current?.follow(() => ({ x: clientX, y: clientY }));
              }}
              onPointerLeave={() => follower.current?.hide()}
              onFocus={({ currentTarget }) => {
                if (!currentTarget.matches(":focus-visible")) return;
                setShownIndex(index);
                follower.current?.follow(() => besideTitle(currentTarget));
              }}
              onBlur={() => follower.current?.hide()}
            >
              <h3>{title}</h3>
              <p>{issuer}</p>
              <Icon src={arrow} className={styles.arrow} />
            </a>
          </li>
        ))}
      </Glide>

      <div ref={circleRef} className={styles.circle} aria-hidden="true">
        {certifications.map(({ title, image }, index) => (
          <Image
            key={title}
            src={image}
            alt=""
            sizes="400px"
            data-shown={index === shownIndex || undefined}
          />
        ))}
      </div>
    </section>
  );
}
