import { useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function TimeManagement() {
  const [tasks, setTasks] = useState([
    {
      title: "Complete React Module 5",
      priority: "High",
      completed: false,
    },
    {
      title: "Finish AIML Assignment",
      priority: "High",
      completed: false,
    },
    {
      title: "Revise DBMS Notes",
      priority: "Medium",
      completed: true,
    },
    {
      title: "Practice DSA",
      priority: "Low",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        title: newTask,
        priority: "Medium",
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold">
            Study Planner
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Organize your daily learning.
          </p>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <h2 className="text-xl font-semibold mb-4">
              Add New Task
            </h2>

            <div className="flex gap-4">

              <input
                className="flex-1 border rounded-xl p-3"
                placeholder="Enter task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />

              <button
                onClick={addTask}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 rounded-xl"
              >
                Add
              </button>

            </div>

          </div>

          <div className="grid gap-5">

            {tasks.map((task, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm p-5 flex justify-between items-center"
              >

                <div>

                  <h3
                    className={`font-semibold text-lg ${
                      task.completed ? "line-through text-slate-400" : ""
                    }`}
                  >
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Priority : {task.priority}
                  </p>

                </div>

                <div className="flex gap-3">

                  <button
                    onClick={() => toggleTask(index)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    {task.completed ? "Undo" : "Done"}
                  </button>

                  <button
                    onClick={() => deleteTask(index)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default TimeManagement;