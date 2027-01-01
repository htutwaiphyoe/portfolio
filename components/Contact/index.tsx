import Glide from "@/components/Glide";
import Icon from "@/components/Icon";
import { email, socials } from "@/content/socials";
import styles from "./styles.module.css";

export default function Contact() {
  return (
    <footer id="contact">
      <Glide>
        <div className={styles.board}>
          <h2 className={styles.title}>
            <span>Code</span> <span>or chess?</span>
          </h2>

          <a
            href={`mailto:${email}`}
            title={email}
            aria-label={`Make a move: email ${email}`}
            className={styles.button}
          >
            Make a move
          </a>

          <div className={styles.bottom}>
            <ul className={styles.socials}>
              {socials.map(({ name, href, icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}>
                    <Icon src={icon} />
                  </a>
                </li>
              ))}
            </ul>
            <p>&copy; {new Date().getFullYear()} Htut Wai Phyo</p>
          </div>
        </div>
      </Glide>
    </footer>
  );
}
