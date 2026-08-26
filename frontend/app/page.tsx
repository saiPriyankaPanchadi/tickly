import Sidebar from "./components/Sidebar/Sidebar";
import AppHeader from "./components/AppHeader/AppHeader";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader";
import Statistics from "./components/Statistics/Statistics";
// import { lu } from "react-icons/lu";

export default function Home() {
  return (
    <main className="flex main-h-screen bg-gray-50">
      <Sidebar />
      <section className="flex-1">
        <AppHeader />
        <DashboardHeader />
        <Statistics/>
        <div className="p-10">{/* Dashboard content */}</div>
      </section>
    </main>
  );
}
