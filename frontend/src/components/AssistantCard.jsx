import { useNavigate } from "react-router-dom";

function AssistantCard({ title, description, icon, path }) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="text-3xl mb-3">
          {icon}
        </div>

        <h2 className="text-lg font-semibold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-500 mt-2">
          {description}
        </p>
      </div>

      <button
        onClick={() => navigate(path)}
        className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg font-medium transition"
      >
        Open Assistant →
      </button>
    </div>
  );
}

export default AssistantCard;