import { ReactNode } from "react";
import {
  LuListTodo,
  LuStar,
  LuCalendarDays,
  LuCalendarClock,
  LuCalendarCheck,
  LuSettings,
  LuCircleHelp,
  LuCircleCheckBig,
  LuSparkles,
  LuCrown,
} from "react-icons/lu";
import styles from "./Sidebar.module.css";
type NavItem = {
  label: string;
  icon: ReactNode;
  active: boolean;
};
const navigationItems: NavItem[] = [
  {
    label: "Tasks",
    icon: <LuListTodo />,
    active: true,
  },
  {
    label: "Important",
    icon: <LuStar />,
    active: false,
  },
  {
    label: "Today",
    icon: <LuCalendarDays />,
    active: false,
  },
  {
    label: "Upcoming",
    icon: <LuCalendarClock />,
    active: false,
  },
  {
    label: "Completed",
    icon: <LuCalendarCheck />,
    active: false,
  },
];

const bottomNavigationItems: NavItem[] = [
  {
    label: "Settings",
    icon: <LuSettings />,
    active: false,
  },
  {
    label: "Help & Feedback",
    icon: <LuCircleHelp />,
    active: false,
  },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoIcon}><LuCircleCheckBig/></div>
        <span className={styles.logoText}>Tickly</span>
      </div>
      {/* MainNavigation */}
      <nav className={styles.navigation}>
        {navigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`${styles.navItem} ${item.active ? styles.active : ""}`}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>
      {/* AI assistanta */}
      <div className={styles.aiSection}>
        <button type="button" className={styles.navItem}>
          <span className={styles.navIcon}>
            <LuSparkles />
          </span>
          <span className={styles.navTitle}>AI Assitant</span>
          <span className={styles.newBadge}>New</span>
        </button>
      </div>

      {/* spacer */}
      <div className={styles.spacer}></div>
      {/* bottom navigation */}
      <nav className={styles.bottomNavigation}>
        {bottomNavigationItems.map((item) => (
          <button key={item.label} type="button" className={styles.navItem}>
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>
      {/* upgrade card */}
      <div className={styles.upgradeCard}>
        <div className={styles.crown}><LuCrown/></div>
        <h2 className={styles.upgradeTitle}>Upgrade to Pro</h2>
        <p className={styles.upgradeDescription}>
          Unlock unlimited AI chats, custom lists and more.
        </p>
        <button className={styles.upgradeButton}>Upgrade Now</button>
      </div>
    </aside>
  );
}
