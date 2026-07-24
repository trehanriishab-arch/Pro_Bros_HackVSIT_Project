function InvestmentCard({ investment }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-xl transition-all duration-300">

      <div className="flex items-center justify-between mb-4">

        <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
          {investment.type}
        </span>

        <span className="text-yellow-500 font-semibold">
          {investment.rating}
        </span>

      </div>

      <h2 className="text-xl font-bold text-slate-800 mb-4">
        {investment.name}
      </h2>

      <div className="space-y-3 text-sm text-slate-600">

        <p>
          <span className="font-semibold">Risk:</span>{" "}
          {investment.risk}
        </p>

        <p>
          <span className="font-semibold">Expected Return:</span>{" "}
          {investment.returns}
        </p>

        <p>
          <span className="font-semibold">Minimum Investment:</span>{" "}
          {investment.min}
        </p>

      </div>

      <div className="grid grid-cols-3 gap-3 mt-6">

        <button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 text-sm">
          Invest
        </button>

        <button className="border rounded-lg py-2 text-sm hover:bg-slate-100">
          Compare
        </button>

        <button className="border rounded-lg py-2 text-sm hover:bg-slate-100">
          Learn
        </button>

      </div>

    </div>
  );
}

export default InvestmentCard;