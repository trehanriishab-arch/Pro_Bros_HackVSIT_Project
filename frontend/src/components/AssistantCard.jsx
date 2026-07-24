import { useNavigate } from "react-router-dom";

function AssistantCard({ title, description, icon, path }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h2 style={{ fontSize: "24px" }}>
          {icon} {title}
        </h2>

        <p style={{ color: "#666", marginTop: "10px" }}>
          {description}
        </p>
      </div>

      <button
        onClick={() => navigate(path)}
        style={{
          marginTop: "20px",
          padding: "12px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Open
      </button>
    </div>
  );
}

export default AssistantCard;