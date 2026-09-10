import Sidebar from "./components/Sidebar/Sidebar";
import AppHeader from "./components/AppHeader/AppHeader";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader";
import Statistics from "./components/Statistics/Statistics";
import DashboardContent from "./components/DashboardContent/DashboardContent";
import type { Task } from "./components/TaskSection/TaskSection";
import Footer from "./components/Footer/Footer";

const todayTasks: Task[] = [
  {
    id: 1,
    title: "Review React architecture",
    dueTime: "Today, 10:00 AM",
    completed: false,
    important: true,
  },
  {
    id: 2,
    title: "Build Tickly UI",
    dueTime: "Today, 12:00 PM",
    completed: true,
  },
  {
    id: 3,
    title: "Learn FastAPI",
    dueTime: "Today, 4:00 PM",
    completed: false,
  },
];

const tomorrowTasks: Task[] = [
  {
    id: 4,
    title: "Design PostgreSQL schema",
    dueTime: "Tomorrow, 10:00 AM",
    completed: false,
  },
  {
    id: 5,
    title: "Integrate Redis for caching",
    dueTime: "Tomorrow, 2:00 PM",
    completed: false,
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <section className="flex-1">
        <AppHeader />

        <DashboardHeader />

        <Statistics />

        <DashboardContent
          todayTasks={todayTasks}
          tomorrowTasks={tomorrowTasks}
        />
        <Footer/>
      </section>
    </main>
  );
}