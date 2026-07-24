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

          {/* Assistant Cards */}

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome to SustainEdu
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Choose an assistant to continue.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            <AssistantCard
              title="Finance"
              icon="💰"
              description="Track income, expenses and sustainability."
              path="/finance"
            />

            <AssistantCard
              title="Education"
              icon="📚"
              description="Study materials, notes and quizzes."
              path="/education"
            />

            <AssistantCard
              title="Investments"
              icon="📈"
              description="Learn investing and monitor your portfolio."
              path="/investments"
            />

            <AssistantCard
              title="Time Management"
              icon="⏰"
              description="Plan your day and manage your schedule."
              path="/timemanagement"
            />

          </div>

          {/* Overview */}

          <h2 className="text-2xl font-semibold mb-5">
            Quick Overview
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <OverviewCard
              title="Monthly Income"
              value="₹4,50,000"
            />

            <OverviewCard
              title="Monthly Expenses"
              value="₹1,45,000"
            />

            <OverviewCard
              title="Savings"
              value="67.8%"
            />

            <OverviewCard
              title="Sustainability"
              value="88/100"
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;