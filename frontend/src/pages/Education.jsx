import { useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

function Education() {
  const [search, setSearch] = useState("");

  const courses = [
    {
      title: "Complete React Developer",
      platform: "Udemy",
      duration: "36 Hours",
      level: "Intermediate",
      price: "₹599",
      rating: "4.8 ⭐",
      category: "Web Development",
    },
    {
      title: "CS50 Introduction to Computer Science",
      platform: "Harvard",
      duration: "12 Weeks",
      level: "Beginner",
      price: "Free",
      rating: "4.9 ⭐",
      category: "Programming",
    },
    {
      title: "Python for Everybody",
      platform: "Coursera",
      duration: "8 Months",
      level: "Beginner",
      price: "Free",
      rating: "4.8 ⭐",
      category: "Python",
    },
    {
      title: "Machine Learning Specialization",
      platform: "Coursera",
      duration: "3 Months",
      level: "Intermediate",
      price: "₹3500",
      rating: "4.9 ⭐",
      category: "AI",
    },
    {
      title: "JavaScript Full Course",
      platform: "YouTube",
      duration: "11 Hours",
      level: "Beginner",
      price: "Free",
      rating: "4.7 ⭐",
      category: "JavaScript",
    },
    {
      title: "Data Structures",
      platform: "GeeksforGeeks",
      duration: "45 Days",
      level: "Intermediate",
      price: "₹999",
      rating: "4.6 ⭐",
      category: "DSA",
    },
  ];

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase()) ||
      course.platform.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">

        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Explore Courses
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Search thousands of learning resources from multiple platforms.
          </p>

          <input
            type="text"
            placeholder="Search React, AI, Python, DSA..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl p-4 mb-8"
          />

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition"
              >

                <div className="flex items-center justify-between mb-4">

                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                    {course.platform}
                  </span>

                  <span className="text-yellow-500 font-semibold">
                    {course.rating}
                  </span>

                </div>

                <h2 className="text-xl font-bold text-slate-800 mb-3">
                  {course.title}
                </h2>

                <div className="space-y-2 text-sm text-slate-600">

                  <p>
                    <span className="font-semibold">Category:</span>{" "}
                    {course.category}
                  </p>

                  <p>
                    <span className="font-semibold">Level:</span>{" "}
                    {course.level}
                  </p>

                  <p>
                    <span className="font-semibold">Duration:</span>{" "}
                    {course.duration}
                  </p>

                  <p>
                    <span className="font-semibold">Price:</span>{" "}
                    {course.price}
                  </p>

                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">

                  <button
                    className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 text-sm"
                  >
                    Start
                  </button>

                  <button
                    className="border rounded-lg py-2 text-sm hover:bg-slate-100"
                  >
                    Save
                  </button>

                  <button
                    className="border rounded-lg py-2 text-sm hover:bg-slate-100"
                  >
                    Compare
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="mt-12 bg-white rounded-2xl shadow-sm p-6">

            <h2 className="text-2xl font-bold mb-5">
              AI Recommendations
            </h2>

            <div className="space-y-4">

              <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                🤖 Based on your interests, React and Machine Learning are
                currently the best choices.
              </div>

              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                📈 Free resources from Harvard, Coursera and YouTube can save
                you over ₹20,000.
              </div>

              <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
                💡 Complete React first before starting Next.js for a smoother
                learning path.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Education; 