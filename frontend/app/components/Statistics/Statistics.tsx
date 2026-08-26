import type { ReactNode } from "react";
import {
  LuCalendarCheck,
  LuCircleCheck,
  LuClock3,
  LuFlag,
} from "react-icons/lu";

import styles from "./Statistics.module.css";

type StatCardData = {
  label: string;
  value: number;
  icon: ReactNode;
  variant: "purple" | "green" | "orange" | "pink";
};

const statistics: StatCardData[] = [
  {
    label: "Total Tasks",
    value: 8,
    icon: <LuCalendarCheck />,
    variant: "purple",
  },
  {
    label: "Completed",
    value: 3,
    icon: <LuCircleCheck />,
    variant: "green",
  },
  {
    label: "Pending",
    value: 5,
    icon: <LuClock3 />,
    variant: "orange",
  },
  {
    label: "Important",
    value: 2,
    icon: <LuFlag />,
    variant: "pink",
  },
];

type StatCardProps = StatCardData;

function StatCard({
  label,
  value,
  icon,
  variant,
}: StatCardProps) {
  return (
    <article className={styles.card}>
      <div className={`${styles.iconWrapper} ${styles[variant]}`}>
        {icon}
      </div>

      <div className={styles.content}>
        <span className={styles.value}>{value}</span>

        <span className={styles.label}>{label}</span>
      </div>

      <div className={`${styles.chart} ${styles[`${variant}Chart`]}`}>
        <svg
          viewBox="0 0 180 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M2 28 C15 28 20 18 32 22 C43 26 48 12 60 14 C73 16 76 29 88 22 C100 15 104 8 116 18 C128 28 134 15 145 21 C157 28 166 20 178 23"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
    </article>
  );
}

export default function Statistics() {
  return (
    <section className={styles.statistics}>
      {statistics.map((stat) => (
        <StatCard
          key={stat.label}
          {...stat}
        />
      ))}
    </section>
  );
}