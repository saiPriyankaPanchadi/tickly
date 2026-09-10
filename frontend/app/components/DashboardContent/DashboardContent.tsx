"use client";
import { useState } from "react";

import TaskToolbar from "../TaskToolbar/TaskToolbar";
import TaskSection, {
  type Task,
} from "../TaskSection/TaskSection";
import Calendar from "../Calender/Calender";
import Filters from "../Filters/Filters";
import AIAssistant from "../AIAssistant/AIAssistant";

import styles from "./DashboardContent.module.css";

type DashboardContentProps = {
  todayTasks: Task[];
  tomorrowTasks: Task[];
};

export default function DashboardContent({
  todayTasks,
  tomorrowTasks,
}: DashboardContentProps) {
  const [todayTaskList, setTodayTaskList] =
    useState(todayTasks);

  const [tomorrowTaskList, setTomorrowTaskList] =
    useState(tomorrowTasks);

  const toggleTask = (taskId: number) => {
    setTodayTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );

    setTomorrowTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  return (
    <div className={styles.layout}>
      <main className={styles.mainColumn}>
        <TaskToolbar />

        <TaskSection
          title="Today"
          tasks={todayTaskList}
          onToggleTask={toggleTask}
        />

        <TaskSection
          title="Tomorrow"
          tasks={tomorrowTaskList}
          onToggleTask={toggleTask}
        />
      </main>

      <aside className={styles.sidebarColumn}>
        <Calendar />
        <Filters />
        <AIAssistant />
      </aside>
    </div>
  );
}