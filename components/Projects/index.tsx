import Image from "next/image";
import ShowcaseLink from "@/components/ShowcaseLink";
import Icon from "@/components/Icon";
import { projects } from "@/content/projects";
import arrow from "@/images/icons/arrow.svg";
import DragPreview from "./DragPreview";
import styles from "./styles.module.css";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="visually-hidden">Projects</h2>
      <ul className={styles.projects}>
        {projects.map(({ name, description, href, logo, cover }) => (
          <li key={name}>
            <ShowcaseLink href={href} className={styles.link}>
              <div className={styles.cover} aria-hidden="true">
                {cover ? (
                  <Image src={cover} alt="" fill sizes="(max-width: 860px) 100vw, 40vw" />
                ) : (
                  <DragPreview />
                )}
              </div>
              <Image src={logo} alt="" sizes="180px" className={styles.logo} />
              <div className={styles.footer}>
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <Icon src={arrow} className={styles.arrow} />
              </div>
            </ShowcaseLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
