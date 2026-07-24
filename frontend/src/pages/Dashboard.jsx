import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";
import AssistantCard from "../components/AssistantCard";
import OverviewCard from "../components/OverviewCard";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">

          <h1 className="text-4xl font-bold text-slate-800">
            Welcome to SustainEdu 👋
          </h1>

          <p className="text-slate-500 mt-3 mb-8 max-w-3xl">
            Discover the best courses from across the internet, track your
            learning journey, manage your study schedule and stay on top of
            your student finances — all from one platform.
          </p>

          {/* Main Modules */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            <AssistantCard
              title="Explore Courses"
              icon="📚"
              description="Browse learning resources from multiple platforms."
              path="/education"
            />

            <AssistantCard
              title="My Learning"
              icon="🎓"
              description="Track enrolled courses and monitor your progress."
              path="/my-learning"
            />

            <AssistantCard
              title="Student Finance"
              icon="💰"
              description="Manage budget, expenses and education costs."
              path="/finance"
            />

            <AssistantCard
              title="Study Planner"
              icon="📅"
              description="Organize tasks, deadlines and study sessions."
              path="/timemanagement"
            />

          </div>

          {/* Overview */}

          <h2 className="text-2xl font-semibold mb-5">
            Quick Overview
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <OverviewCard
              title="Courses Enrolled"
              value="08"
            />

            <OverviewCard
              title="Tasks Today"
              value="05"
            />

            <OverviewCard
              title="Budget Left"
              value="₹4,500"
            />

            <OverviewCard
              title="Learning Streak"
              value="🔥 14 Days"
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;