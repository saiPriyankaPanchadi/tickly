import { LuHeart, LuSparkles } from "react-icons/lu";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <span className={styles.logo}>
          <LuSparkles />
        </span>

        <span className={styles.name}>Tickly</span>
      </div>

      <p className={styles.message}>
        Made with <LuHeart className={styles.heart} /> for productivity
      </p>
    </footer>
  );
}