import styles from "./DashboardHeader.module.css";

export default function DashboardHeader() {
  return (
    <section className={styles.header}>
      <h1 className={styles.title}>
        Good morning, Priyanka! <span>👋</span>
      </h1>

      <p className={styles.subtitle}>
        Here&apos;s what you have planned today.
      </p>
    </section>
  );
}