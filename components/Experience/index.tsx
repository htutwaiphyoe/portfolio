import { milestones } from "@/content/milestones";
import { formatPeriod, positionOf, yearTicks } from "./timeline";
import styles from "./styles.module.css";

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <h2>A decade-long journey</h2>

      <div className={`${styles.row} ${styles.axis}`} aria-hidden="true">
        <span />
        <div className={styles.years}>
          {yearTicks.map(({ year, left }) => (
            <span key={year} style={{ left }}>
              {year}
            </span>
          ))}
        </div>
      </div>

      <ul>
        {milestones.map(({ title, place, kind, start, end }) => (
          <li
            key={title}
            className={`${styles.row} ${styles.milestone}`}
            style={positionOf(start, end)}
          >
            <div>
              <h3>{title}</h3>
              <p>
                {place}, {formatPeriod(start, end)}
              </p>
            </div>
            <div className={styles.track}>
              <div className={`${styles.bar} ${styles[kind]}`} />
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.legend} aria-hidden="true">
        <span>
          <i className={styles.work} />
          Work
        </span>
        <span>
          <i className={styles.education} />
          Education
        </span>
      </div>
    </section>
  );
}
