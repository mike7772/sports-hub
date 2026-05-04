const navItems = ['Dashboard', 'Fixtures', 'Leagues', 'Teams', 'Standings', 'Highlights', 'Settings'];

export function Sidebar() {
  return (
    <aside className="hidden w-64 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 lg:block">
      <p className="mb-10 text-lg font-semibold tracking-wide text-white">The Sports Hub</p>
      <nav className="space-y-2">
        {navItems.map((item, index) => (
          <button
            key={item}
            type="button"
            className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${
              index === 1
                ? 'bg-blue-600/25 text-blue-200'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
