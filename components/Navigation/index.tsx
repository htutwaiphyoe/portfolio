import { navigation } from "@/content/navigation";
import styles from "./styles.module.css";

export default function Navigation() {
  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        {navigation.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
