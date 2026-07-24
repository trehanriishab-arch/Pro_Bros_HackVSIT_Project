function OverviewCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color: "#16a34a",
          marginTop: "10px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default OverviewCard;