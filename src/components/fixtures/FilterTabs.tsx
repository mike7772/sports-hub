import type { ReactNode } from 'react';
import { useState } from 'react';
import { FILTER_TABS } from '../../constants/fixtures';

export function FilterTabs() {
  const [activeLabel, setActiveLabel] = useState(
    FILTER_TABS.find((tab) => tab.active)?.label ?? FILTER_TABS[0]?.label ?? '',
  );

  const iconByLabel: Record<string, ReactNode> = {
    Live: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        <path d="M7.5 7.5C5.1 9.9 5.1 14.1 7.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16.5 7.5C18.9 9.9 18.9 14.1 16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M4.5 4.5C0.5 8.5 0.5 15.5 4.5 19.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M19.5 4.5C23.5 8.5 23.5 15.5 19.5 19.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    Favorites: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21L10.55 19.68C5.4 15.02 2 11.93 2 8.15C2 5.06 4.42 2.65 7.5 2.65C9.24 2.65 10.9 3.46 12 4.73C13.1 3.46 14.76 2.65 16.5 2.65C19.58 2.65 22 5.06 22 8.15C22 11.93 18.6 15.02 13.45 19.68L12 21Z" />
      </svg>
    ),
  };

  return (
    <section className="mt-4 flex gap-3 bg-[#181921] py-3">
      {FILTER_TABS.map((tab) => {
        const isActive = tab.label === activeLabel;

        return (
        <button
          key={tab.label}
          type="button"
          onClick={() => setActiveLabel(tab.label)}
          aria-pressed={isActive}
          className={
            isActive
              ? 'inline-flex shrink-0 items-center justify-start gap-1 md:gap-3 rounded-xl bg-[#00F5A3] px-3 py-3 text-[#092024]'
              : 'inline-flex shrink-0 items-center justify-start gap-1 md:gap-3 rounded-xl bg-[#1D1E2B] px-2 py-3 text-[#D1D5DB]'
          }
        >
          {iconByLabel[tab.label] ? <span aria-hidden="true">{iconByLabel[tab.label]}</span> : null}
          <span className="text-[14px] font-medium leading-none mx-2">{tab.label}</span>
          <span
            className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[14px] font-semibold leading-none ${
              isActive ? 'bg-[#252636] text-[#00F5A3]' : 'bg-[#181921] text-[#F8FAFC]'
            }`}
          >
            {tab.count}
          </span>
        </button>
        );
      })}
    </section>
  );
}
