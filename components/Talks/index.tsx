import Image from "next/image";
import Glide from "@/components/Glide";
import { talks } from "@/content/talks";
import styles from "./styles.module.css";

export default function Talks() {
  return (
    <section id="talks" className={styles.terminal}>
      <div className={styles.windowButtons} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <h2 className="visually-hidden">My talks so far</h2>
      <p className={styles.command} aria-hidden="true">
        <b>$</b> ls talks --all
      </p>

      <Glide as="ul" className={styles.talks}>
        {talks.map(({ title, event, host, links }) => (
          <li key={title} style={{ borderColor: host.color }}>
            <h3>
              <Image src={host.logo} alt="" sizes="42px" />
              {title}
            </h3>
            <p>{event}</p>
            <p className={styles.links}>
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label}: ${title}`}
                >
                  {label}
                </a>
              ))}
            </p>
          </li>
        ))}
      </Glide>

      <p className={styles.prompt} aria-hidden="true">
        <b>$</b> <span className={styles.cursor} />
      </p>
    </section>
  );
}
