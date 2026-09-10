import {
    LuCalendarDays,
    LuCircleCheck,
    LuFlag,
  } from "react-icons/lu";
  
  import styles from "./Filters.module.css";
  
  type Filter = {
    id: string;
    label: string;
    icon: React.ReactNode;
    variant: "important" | "completed" | "today";
  };
  
  const filters: Filter[] = [
    {
      id: "important",
      label: "Important",
      icon: <LuFlag />,
      variant: "important",
    },
    {
      id: "completed",
      label: "Completed",
      icon: <LuCircleCheck />,
      variant: "completed",
    },
    {
      id: "today",
      label: "Today",
      icon: <LuCalendarDays />,
      variant: "today",
    },
  ];
  
  export default function Filters() {
    return (
      <section className={styles.filters}>
        <div className={styles.header}>
          <h2>Filters</h2>
  
          <button
            type="button"
            className={styles.clearButton}
          >
            Clear all
          </button>
        </div>
  
        <div className={styles.filterList}>
          {filters.map((filter) => (
            <label
              key={filter.id}
              className={styles.filterItem}
            >
              <input
                type="checkbox"
                className={styles.checkbox}
              />
  
              <span
                className={`${styles.icon} ${styles[filter.variant]}`}
              >
                {filter.icon}
              </span>
  
              <span className={styles.label}>
                {filter.label}
              </span>
            </label>
          ))}
        </div>
      </section>
    );
  }