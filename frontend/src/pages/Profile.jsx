import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function Profile() {
  const skills = [
    "Python",
    "Machine Learning",
    "React",
    "Power BI",
    "SQL",
    "Java",
    "C",
    "Data Visualization",
  ];

  const achievements = [
    "🏆 Genpact Intern",
    "🥈 2nd Place - ExamEcho Hackathon",
    "📚 38 Learning Modules Completed",
    "🔥 14 Day Learning Streak",
  ];

  const goals = [
    "Complete AIML Degree",
    "Master Full Stack Development",
    "Build 10 AI Projects",
    "Get a PPO",
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">
          <h1 className="text-3xl font-bold text-slate-800">
            My Profile
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Track your learning journey and achievements.
          </p>

          {/* Profile Card */}

          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-8">

            <div className="w-36 h-36 rounded-full bg-emerald-600 text-white flex items-center justify-center text-5xl font-bold">
              R
            </div>

            <div className="flex-1">

              <h2 className="text-3xl font-bold">
                Riishab Trehan
              </h2>

              <p className="text-slate-500 mt-2">
                B.Tech Artificial Intelligence & Machine Learning
              </p>

              <p className="text-slate-500">
                Vivekananda Institute of Professional Studies
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full">
                  AIML
                </span>

                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                  React Developer
                </span>

                <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">
                  AI Enthusiast
                </span>

              </div>

            </div>

          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-4 gap-5 mt-8">

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-slate-500">Courses</p>
              <h2 className="text-3xl font-bold mt-2">
                38
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-slate-500">Projects</p>
              <h2 className="text-3xl font-bold mt-2">
                12
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-slate-500">Certificates</p>
              <h2 className="text-3xl font-bold mt-2">
                8
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-slate-500">Learning Streak</p>
              <h2 className="text-3xl font-bold text-orange-500 mt-2">
                🔥 14
              </h2>
            </div>

          </div>

          {/* Skills */}

          <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-2xl font-bold mb-5">
              Skills
            </h2>

            <div className="flex flex-wrap gap-3">

              {skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-slate-100 px-4 py-2 rounded-full hover:bg-emerald-100 transition"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>

          {/* Achievements */}

          <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-2xl font-bold mb-5">
              Achievements
            </h2>

            <div className="space-y-4">

              {achievements.map((achievement) => (
                <div
                  key={achievement}
                  className="border rounded-lg p-4 hover:bg-slate-50"
                >
                  {achievement}
                </div>
              ))}

            </div>

          </div>

          {/* Goals */}

          <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-2xl font-bold mb-5">
              Career Goals
            </h2>

            <div className="space-y-5">

              {goals.map((goal, index) => (

                <div key={goal}>

                  <div className="flex justify-between mb-2">
                    <span>{goal}</span>
                    <span>{(index + 1) * 20}%</span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-3">

                    <div
                      className="bg-emerald-600 h-3 rounded-full"
                      style={{
                        width: `${(index + 1) * 20}%`,
                      }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;