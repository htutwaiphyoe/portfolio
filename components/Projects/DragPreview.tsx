import styles from "./DragPreview.module.css";

/** Two lists, with a card that moves from the lower one to the upper one. */
export default function DragPreview() {
  return (
    <div className={styles.preview}>
      <div className={styles.upperList}>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={styles.lowerList}>
        <i />
        <i />
        <i />
        <i />
      </div>
      <i className={styles.movingCard} />
    </div>
  );
}
