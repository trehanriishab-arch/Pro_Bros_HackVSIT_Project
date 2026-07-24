import { Link, useLocation } from "react-router-dom";

function SideBar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Explore Courses",
      path: "/education",
    },
    {
      name: "My Learning",
      path: "/my-learning",
    },
    {
      name: "Student Finance",
      path: "/finance",
    },
    {
      name: "Study Planner",
      path: "/timemanagement",
    },
    {
      name: "Profile",
      path: "/profile",
    },
  ];

  return (
    <aside className="w-64 h-screen sticky top-0 bg-white border-r border-slate-200 flex flex-col justify-between">

      <div>

        <div className="h-16 flex items-center px-6 border-b">

          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold">
            S
          </div>

          <div className="ml-3">

            <h2 className="font-bold text-slate-800">
              SustainEdu
            </h2>

            <p className="text-xs text-slate-500">
              Learn • Track • Grow
            </p>

          </div>

        </div>

        <nav className="p-4 space-y-2">

          {menuItems.map((item) => (

            <Link
              key={item.name}
              to={item.path}
              className={`block px-4 py-3 rounded-xl transition font-medium ${
                location.pathname === item.path
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.name}
            </Link>

          ))}

        </nav>

      </div>

      <div className="p-5 border-t">

        <div className="font-semibold text-slate-800">
          Alex Morgan
        </div>

        <div className="text-sm text-emerald-600">
          🔥 14 Day Learning Streak
        </div>

      </div>

    </aside>
  );
}

export default SideBar;