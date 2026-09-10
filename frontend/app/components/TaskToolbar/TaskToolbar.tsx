import { LuPlus, LuSearch } from "react-icons/lu";

import styles from "./TaskToolbar.module.css";

export default function TaskToolbar() {
  return (
    <section className={styles.toolbar}>
      <div className={styles.searchContainer}>
        <LuSearch className={styles.searchIcon} />

        <input
          type="search"
          placeholder="Search tasks..."
          className={styles.searchInput}
          aria-label="Search tasks"
        />
      </div>

      <button
        type="button"
        className={styles.addButton}
      >
        <LuPlus />

        <span>Add Task</span>
      </button>
    </section>
  );
}