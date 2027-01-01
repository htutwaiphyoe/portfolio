import { currentCompany, previousCompany } from "@/content/companies";
import BookingCard from "./BookingCard";
import CompanyPanel from "./CompanyPanel";
import PostCard from "./PostCard";
import styles from "./styles.module.css";

export default function Work() {
  return (
    <section id="work">
      <h2 className="visually-hidden">Work</h2>
      <ul className={styles.companies}>
        <CompanyPanel company={currentCompany} card={<PostCard />} />
        <CompanyPanel company={previousCompany} card={<BookingCard />} />
      </ul>
    </section>
  );
}
