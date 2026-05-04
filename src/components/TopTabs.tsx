const tabs = ['Live', 'Matches', 'Standings'];

export function TopTabs() {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-slate-900 p-2">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          type="button"
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            index === 0 ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
