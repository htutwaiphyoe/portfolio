import Image from "next/image";
import Glide from "@/components/Glide";
import { recommendations, recommendationsUrl } from "@/content/recommendations";
import Highlighted from "./Highlighted";
import styles from "./styles.module.css";

export default function Recommendations() {
  return (
    <section id="recommendations" className={styles.recommendations}>
      <h2>
        Recommendations{" "}
        <span className={styles.faces} aria-hidden="true">
          {recommendations.map(({ name, photo }) => (
            <Image key={name} src={photo} alt="" />
          ))}
        </span>{" "}
        on LinkedIn
      </h2>

      <Glide as="ul" className={styles.chat}>
        {recommendations.map(({ name, role, photo, date, paragraphs, highlight }) => (
          <li key={name}>
            {date && (
              <p className={styles.date}>
                <time dateTime={date.iso}>{date.label}</time>
              </p>
            )}
            <figure>
              <Image src={photo} alt="" className={styles.photo} />
              <div>
                <figcaption>
                  <b>{name}</b>
                  <span>{role}</span>
                </figcaption>
                <blockquote>
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      <Highlighted text={paragraph} phrase={highlight} />
                    </p>
                  ))}
                </blockquote>
              </div>
            </figure>
          </li>
        ))}
      </Glide>

      <p className={styles.source}>
        <a href={recommendationsUrl} target="_blank" rel="noreferrer">
          See them on LinkedIn
        </a>
      </p>
    </section>
  );
}
