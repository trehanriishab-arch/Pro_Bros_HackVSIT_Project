function TopBar() {
  return (
    <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0">

      <div className="flex items-center gap-3">
        <h1 className="text-base font-semibold">
          Dashboard
        </h1>

        <span className="px-2 py-0.5 rounded border text-[11px] font-mono font-semibold">
          ₹ INR
        </span>
      </div>

      <div className="flex items-center gap-3">

        <button className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs">
          🚀 Deploy
        </button>

        <button className="px-2.5 py-1 rounded text-xs bg-indigo-50 border border-indigo-200">
          Full Admin Control
        </button>

        <button className="p-2 rounded text-xs border">
          🌙 Dark
        </button>

      </div>

    </header>
  );
}

export default TopBar;