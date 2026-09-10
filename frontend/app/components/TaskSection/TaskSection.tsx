import {
  LuCalendarDays,
  LuCircleCheck,
  LuMoveVertical,
} from "react-icons/lu";

import styles from "./TaskSection.module.css";

export type Task = {
  id: number;
  title: string;
  dueTime: string;
  completed: boolean;
  important?: boolean;
};

type TaskSectionProps = {
  title: string;
  tasks: Task[];
  onToggleTask: (taskId: number) => void;
};

function TaskRow({
  task,
  onToggleTask,
}: {
  task: Task;
  onToggleTask: (taskId: number) => void;
}) {
  return (
    <article className={styles.task}>
      <button
        type="button"
        className={styles.checkButton}
        aria-label={
          task.completed
            ? `Mark ${task.title} as incomplete`
            : `Mark ${task.title} as complete`
        }
        onClick={() => onToggleTask(task.id)}
      >
        {task.completed ? (
          <LuCircleCheck className={styles.completedIcon} />
        ) : (
          <span className={styles.incompleteIcon}>
            ○
          </span>
        )}
      </button>

      <div className={styles.taskContent}>
        <div className={styles.taskTitleRow}>
          <span
            className={`${styles.taskTitle} ${
              task.completed
                ? styles.completedTitle
                : ""
            }`}
          >
            {task.title}
          </span>

          {task.important && (
            <span className={styles.importantBadge}>
              Important
            </span>
          )}
        </div>

        <div className={styles.dueTime}>
          <LuCalendarDays />
          <span>{task.dueTime}</span>
        </div>
      </div>

      <button
        type="button"
        className={styles.moreButton}
        aria-label={`More options for ${task.title}`}
      >
        <LuMoveVertical />
      </button>
    </article>
  );
}

export default function TaskSection({
  title,
  tasks,
  onToggleTask,
}: TaskSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div className={styles.titleContainer}>
          <h2>{title}</h2>

          <span className={styles.count}>
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          className={styles.viewAll}
        >
          View all
        </button>
      </div>

      <div className={styles.taskList}>
        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggleTask={onToggleTask}
          />
        ))}
      </div>
    </section>
  );
}