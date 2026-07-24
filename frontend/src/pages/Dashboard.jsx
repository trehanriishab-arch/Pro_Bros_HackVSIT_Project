import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function Dashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">

      <SideBar />

      <div className="flex-1">

        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome Back 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Everything you need to manage your learning journey in one place.
          </p>

          <div className="grid lg:grid-cols-4 gap-6 mt-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-slate-500 text-sm">
                Courses Enrolled
              </h3>

              <h1 className="text-4xl font-bold mt-3">
                8
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-slate-500 text-sm">
                Tasks Today
              </h3>

              <h1 className="text-4xl font-bold mt-3">
                5
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-slate-500 text-sm">
                Budget Left
              </h3>

              <h1 className="text-4xl font-bold mt-3">
                ₹4,500
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-slate-500 text-sm">
                Learning Streak
              </h3>

              <h1 className="text-4xl font-bold mt-3">
                🔥14
              </h1>
            </div>

          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <h2 className="text-2xl font-bold">
                Continue Learning
              </h2>

              <div className="mt-6">

                <div className="flex justify-between">

                  <span>Complete React Developer</span>

                  <span>72%</span>

                </div>

                <div className="w-full h-3 bg-slate-200 rounded-full mt-3">

                  <div
                    className="bg-emerald-500 h-3 rounded-full"
                    style={{ width: "72%" }}
                  />

                </div>

                <button className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl">

                  Resume Course

                </button>

              </div>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <h2 className="text-2xl font-bold">
                Today's Tasks
              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex justify-between">
                  <span>Finish React Module 5</span>
                  <span>⏳</span>
                </div>

                <div className="flex justify-between">
                  <span>Complete AI Assignment</span>
                  <span>📌</span>
                </div>

                <div className="flex justify-between">
                  <span>Revise DBMS Notes</span>
                  <span>✅</span>
                </div>

                <div className="flex justify-between">
                  <span>Practice DSA</span>
                  <span>⏳</span>
                </div>

              </div>

            </div>

          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <h2 className="text-2xl font-bold">
                AI Suggestions
              </h2>

              <div className="space-y-4 mt-6">

                <div className="bg-blue-50 p-4 rounded-xl">
                  🤖 Complete React before starting Next.js.
                </div>

                <div className="bg-emerald-50 p-4 rounded-xl">
                  💡 A free Machine Learning course matches your interests.
                </div>

                <div className="bg-yellow-50 p-4 rounded-xl">
                  💰 You have enough budget to purchase one premium course this month.
                </div>

              </div>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <h2 className="text-2xl font-bold">
                Quick Access
              </h2>

              <div className="grid grid-cols-2 gap-4 mt-6">

                <button className="bg-emerald-600 text-white rounded-xl py-4 hover:bg-emerald-700">
                  Explore Courses
                </button>

                <button className="bg-slate-900 text-white rounded-xl py-4">
                  Student Finance
                </button>

                <button className="border rounded-xl py-4 hover:bg-slate-100">
                  My Learning
                </button>

                <button className="border rounded-xl py-4 hover:bg-slate-100">
                  Study Planner
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;