import { useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function TimeManagement() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([
    { text: "Complete React Assignment", done: false },
    { text: "Study Machine Learning", done: true },
    { text: "Hackathon Development", done: false },
    { text: "Revise SQL", done: false },
  ]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: task,
        done: false,
      },
    ]);

    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const completed = tasks.filter((t) => t.done).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

  return (
    <div className="flex min-h-screen bg-slate-100">

      <SideBar />

      <div className="flex-1">

        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold">
            Time Management Assistant
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Organize your day and stay productive.
          </p>

          {/* Stats */}

          <div className="grid md:grid-cols-4 gap-5 mb-8">

            <div className="bg-white rounded-xl shadow p-5">
              <p>Tasks</p>
              <h2 className="text-3xl font-bold">
                {tasks.length}
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p>Completed</p>
              <h2 className="text-3xl font-bold text-green-600">
                {completed}
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p>Progress</p>
              <h2 className="text-3xl font-bold">
                {progress}%
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p>Study Streak</p>
              <h2 className="text-3xl font-bold text-blue-600">
                🔥 14
              </h2>
            </div>

          </div>

          {/* Add Task */}

          <div className="bg-white rounded-xl shadow p-6 mb-8">

            <h2 className="text-xl font-bold mb-4">
              Add Task
            </h2>

            <div className="flex gap-3">

              <input
                className="flex-1 border rounded-lg p-3"
                placeholder="Enter task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />

              <button
                onClick={addTask}
                className="bg-emerald-600 text-white px-6 rounded-lg"
              >
                Add
              </button>

            </div>

          </div>

          {/* Todo */}

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-5">
              Today's Tasks
            </h2>

            <div className="space-y-3">

              {tasks.map((item, index) => (

                <div
                  key={index}
                  className="flex justify-between items-center border rounded-lg p-4"
                >

                  <div className="flex items-center gap-3">

                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleTask(index)}
                    />

                    <span
                      className={
                        item.done
                          ? "line-through text-slate-400"
                          : ""
                      }
                    >
                      {item.text}
                    </span>

                  </div>

                  <button
                    onClick={() => deleteTask(index)}
                    className="text-red-600"
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          </div>

          {/* AI */}

          <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-2xl font-bold mb-4">
              🤖 AI Productivity Tips
            </h2>

            <div className="space-y-4">

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                Finish your highest priority task before lunch.
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                You are most productive between 9 AM and 12 PM.
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                Take a 10 minute break after every 90 minutes of work.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default TimeManagement;