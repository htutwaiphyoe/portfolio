import Icon from "@/components/Icon";
import heart from "@/images/icons/heart.svg";
import Face from "./Face";
import styles from "./PostCard.module.css";

const FLOATING_HEARTS = 6;

/** A community post that collects likes and a comment. */
export default function PostCard() {
  return (
    <div className={styles.card}>
      <div className={styles.author}>
        <Face color="var(--violet)" />
        <p>
          <b>GM</b>
          <small>Chess club, 2 min ago</small>
        </p>
      </div>

      <strong>Chess tonight?</strong>

      <div className={styles.reactions}>
        <span className={styles.likes}>
          <Icon src={heart} />
          <span className={styles.count} />
        </span>
      </div>

      {Array.from({ length: FLOATING_HEARTS }, (_, index) => (
        <Icon key={index} src={heart} className={styles.floatingHeart} />
      ))}

      <div className={styles.comment}>
        <Face color="var(--peach)" />
        <p>
          <b>IM</b>
          <small>I’ll play white!</small>
        </p>
      </div>
    </div>
  );
}
