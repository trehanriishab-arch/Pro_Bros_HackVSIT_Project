function SideBar() {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between h-screen sticky top-0">
      <div>
        <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800 gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
            S
          </div>

          <div>
            <div className="font-semibold tracking-tight text-slate-900 dark:text-white">
              SustainEdu
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              Finance & ESG (₹)
            </div>
          </div>
        </div>

        <nav className="p-3 space-y-1">
          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium bg-slate-900 text-white">
            Dashboard
          </button>

          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
            Expenses
          </button>

          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
            Learn
          </button>

          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
            Analytics
          </button>

          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">
            Settings
          </button>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="text-xs font-semibold">
          Alex Morgan
        </div>

        <div className="text-[11px] text-emerald-600 font-medium">
          Verified ESG Investor
        </div>
      </div>
    </aside>
  );
}

export default SideBar;