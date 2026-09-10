import {
    LuChevronLeft,
    LuChevronRight,
  } from "react-icons/lu";
  
  import styles from './Calender.module.css'
  
  const days = [
    { day: 28, muted: true },
    { day: 29, muted: true },
    { day: 30, muted: true },
    { day: 1 },
    { day: 2 },
    { day: 3 },
    { day: 4 },
    { day: 5 },
    { day: 6 },
    { day: 7 },
    { day: 8 },
    { day: 9 },
    { day: 10 },
    { day: 11 },
    { day: 12 },
    { day: 13 },
    { day: 14 },
    { day: 15 },
    { day: 16 },
    { day: 17 },
    { day: 18 },
    { day: 19 },
    { day: 20, selected: true },
    { day: 21 },
    { day: 22 },
    { day: 23 },
    { day: 24 },
    { day: 25 },
    { day: 26 },
    { day: 27 },
    { day: 28 },
    { day: 29 },
    { day: 30 },
    { day: 31 },
    { day: 1, muted: true },
  ];
  
  const weekDays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];
  
  export default function Calendar() {
    return (
      <section className={styles.calendar}>
        <div className={styles.header}>
          <button
            type="button"
            className={styles.navigationButton}
            aria-label="Previous month"
          >
            <LuChevronLeft />
          </button>
  
          <h2>May 2025</h2>
  
          <button
            type="button"
            className={styles.navigationButton}
            aria-label="Next month"
          >
            <LuChevronRight />
          </button>
        </div>
  
        <div className={styles.weekDays}>
          {weekDays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
  
        <div className={styles.days}>
          {days.map((item, index) => (
            <button
              key={`${item.day}-${index}`}
              type="button"
              className={`
                ${styles.day}
                ${item.muted ? styles.muted : ""}
                ${item.selected ? styles.selected : ""}
              `}
            >
              {item.day}
            </button>
          ))}
        </div>
      </section>
    );
  }