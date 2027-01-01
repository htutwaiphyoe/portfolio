import type { CSSProperties } from "react";
import styles from "./BookingCard.module.css";

const SPOTS = 20;

/** Spreads the order in which spots fill up, so it looks random but is always the same. */
const fillOrder = (index: number) => (index * 7 + 3) % SPOTS;

/** A yoga class that fills up spot by spot. */
export default function BookingCard() {
  return (
    <div className={styles.card}>
      <p className={styles.heading}>
        Yoga, 18:00
        <span className={styles.count} />
      </p>

      <div className={styles.spots}>
        {Array.from({ length: SPOTS }, (_, index) => (
          <i key={index} style={{ "--order": fillOrder(index) } as CSSProperties} />
        ))}
      </div>

      <p className={styles.button}>
        Fully booked
        <span>Pick your spot</span>
      </p>
    </div>
  );
}
