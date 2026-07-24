function OverviewCard({ title, value }) {
  return (
    <div className="card-linear p-5">

      <div className="text-xs font-semibold uppercase text-slate-500">
        {title}
      </div>

      <div className="text-2xl font-bold font-mono mt-2">
        {value}
      </div>

    </div>
  );
}

export default OverviewCard;