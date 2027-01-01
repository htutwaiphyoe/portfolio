import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import ShowcaseLink from "@/components/ShowcaseLink";
import Icon from "@/components/Icon";
import type { Company } from "@/content/companies";
import arrow from "@/images/icons/arrow.svg";
import styles from "./styles.module.css";

type CompanyPanelProps = {
  company: Company;
  /** A small animated look at the product, shown on hover. */
  card: ReactNode;
};

export default function CompanyPanel({ company, card }: CompanyPanelProps) {
  const { name, role, description, href, logo, brandColor, textColor } = company;

  return (
    <li
      className={styles.company}
      style={{ "--brand": brandColor, "--on-brand": textColor } as CSSProperties}
    >
      <ShowcaseLink href={href} className={styles.link}>
        <Image src={logo} alt="" sizes="190px" className={styles.logo} />
        <div className={styles.stage} aria-hidden="true">
          {card}
        </div>

        <div className={styles.footer}>
          <span className={styles.badge}>
            <Image src={logo} alt="" sizes="38px" />
          </span>
          <div className={styles.details}>
            <h3>{name}</h3>
            <p>
              <b>{role}</b>
            </p>
            <p>{description}</p>
          </div>
          <Icon src={arrow} className={styles.arrow} />
        </div>
      </ShowcaseLink>
    </li>
  );
}
