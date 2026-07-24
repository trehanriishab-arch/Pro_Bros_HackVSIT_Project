import { useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function MyLearning() {
  const [search, setSearch] = useState("");

  const courses = [
    {
      title: "Complete React Developer",
      progress: 72,
      deadline: "15 Aug",
      hours: 24,
      status: "In Progress",
      certificate: "Pending",
    },
    {
      title: "Machine Learning Specialization",
      progress: 38,
      deadline: "30 Aug",
      hours: 12,
      status: "Learning",
      certificate: "Pending",
    },
    {
      title: "Python for Everybody",
      progress: 100,
      deadline: "-",
      hours: 42,
      status: "Completed",
      certificate: "Received",
    },
    {
      title: "SQL Bootcamp",
      progress: 58,
      deadline: "10 Aug",
      hours: 18,
      status: "In Progress",
      certificate: "Pending",
    },
  ];

  const filtered = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">
          <h1 className="text-3xl font-bold">My Learning</h1>

          <p className="text-slate-500 mt-2 mb-8">
            Track your courses, progress and achievements.
          </p>

          {/* Overview */}

          <div className="grid md:grid-cols-4 gap-5 mb-8">
            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Courses</p>
              <h2 className="text-3xl font-bold mt-2">12</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Completed</p>
              <h2 className="text-3xl font-bold text-green-600 mt-2">5</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Certificates</p>
              <h2 className="text-3xl font-bold text-blue-600 mt-2">8</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Learning Streak</p>
              <h2 className="text-3xl font-bold text-orange-500 mt-2">
                🔥 14 Days
              </h2>
            </div>
          </div>

          {/* Search */}

          <input
            className="w-full p-4 rounded-xl border mb-8"
            placeholder="Search your courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Course Cards */}

          <div className="grid lg:grid-cols-2 gap-6">
            {filtered.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">{course.title}</h2>

                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {course.status}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>

                  <div className="w-full h-3 bg-slate-200 rounded-full">
                    <div
                      className="h-3 bg-emerald-500 rounded-full"
                      style={{
                        width: `${course.progress}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 mt-6 gap-4 text-center">
                  <div>
                    <p className="text-slate-400 text-sm">Deadline</p>

                    <p className="font-semibold">{course.deadline}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 text-sm">Hours</p>

                    <p className="font-semibold">{course.hours}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 text-sm">Certificate</p>

                    <p className="font-semibold">
                      {course.certificate}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <button className="bg-emerald-600 text-white rounded-lg py-3 hover:bg-emerald-700">
                    Continue
                  </button>

                  <button className="border rounded-lg py-3 hover:bg-slate-100">
                    Notes
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* AI */}

          <div className="bg-white rounded-2xl shadow p-6 mt-10">
            <h2 className="text-2xl font-bold mb-5">
              🤖 AI Learning Recommendations
            </h2>

            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                Finish your React course before starting Next.js.
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                Based on your progress, Data Structures would be an excellent next course.
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                Continue Machine Learning this week to maintain your learning streak.
              </div>
            </div>
          </div>

          {/* Recent Activity */}

          <div className="bg-white rounded-2xl shadow p-6 mt-8">
            <h2 className="text-2xl font-bold mb-5">
              Recent Activity
            </h2>

            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                ✅ Completed Python for Everybody
              </div>

              <div className="border rounded-lg p-4">
                📖 Finished React Chapter 7
              </div>

              <div className="border rounded-lg p-4">
                📝 Downloaded Machine Learning Notes
              </div>

              <div className="border rounded-lg p-4">
                🏆 Earned React Basics Certificate
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyLearning;