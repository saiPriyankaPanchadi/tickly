import { LuBell, LuChevronDown, LuMenu, LuUserRound } from "react-icons/lu";
import styles from "./AppHeader.module.css";

export default function AppHeader() {
  return (
    <header className={styles.header}>
      {/* page greeting
      <div className={styles.greeting}>
      <h1>Good Morning</h1>
      <p>Here's what you planned for today</p> 
      </div>*/}

      {/* ToggleSidebar */}
      <button
        type="button"
        className={styles.menuButton}
        aria-label="Toggle bar"
      >
        <LuMenu />
      </button>

      {/* Right Section */}
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.notificationsButton}
          aria-label="Notifications"
        >
          <LuBell />
          <span className={styles.notificationDot} />
        </button>
        <button
          type="button"
          className={styles.profileButton}
          aria-label="Open Profile"
        >
          <span className={styles.avtar}><LuUserRound/></span>
          <span className={styles.userName}>Priyanka</span>
          <LuChevronDown className={styles.chervonDown} />
        </button>
      </div>
    </header>
  );
}
