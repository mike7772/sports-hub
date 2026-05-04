import { MATCH_TABS } from '../../constants/matchDetails';

export function MatchTabs() {
  return (
    <nav className="mt-2 w-full">
      <div className="flex max-w-full gap-4 overflow-x-auto text-sm text-slate-400 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:w-full md:gap-3 md:overflow-x-visible lg:gap-4">
        {MATCH_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={
              tab === 'Events'
                ? 'shrink-0 whitespace-nowrap border-b-2 border-[#00FFA5] pb-3 font-medium text-slate-100 md:min-w-0 md:flex-1 md:px-1 md:text-center'
                : 'shrink-0 whitespace-nowrap border-b-2 border-transparent pb-3 md:min-w-0 md:flex-1 md:px-1 md:text-center'
            }
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}
