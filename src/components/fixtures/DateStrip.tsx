import { useMemo, useRef, useState } from 'react';
import calendarIcon from '../../assets/calendar.svg';
import calendarIconWhite from '../../assets/whiteCalendar.svg';

export function DateStrip() {
  const [selectedDate, setSelectedDate] = useState(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  });
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const dateItems = useMemo(
    () =>
      [-2, -1, 0, 1, 2].map((offset) => {
        const date = new Date(selectedDate);
        date.setDate(selectedDate.getDate() + offset);

        const isToday = date.toDateString() === new Date().toDateString();
        const isActive = offset === 0;

        return {
          key: date.toISOString(),
          day: isToday
            ? 'Today'
            : date.toLocaleDateString('en-GB', { weekday: 'short' }).replace('.', '').toUpperCase(),
          date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).replace('.', '').toUpperCase(),
          dateObj: date,
          active: isActive,
        };
      }),
    [selectedDate],
  );

  const shiftSelectedDate = (days: number) => {
    setSelectedDate((previous) => {
      const next = new Date(previous);
      next.setDate(previous.getDate() + days);
      return next;
    });
  };

  const openDatePicker = () => {
    if (!dateInputRef.current) return;

    if (typeof dateInputRef.current.showPicker === 'function') {
      dateInputRef.current.showPicker();
      return;
    }

    dateInputRef.current.click();
  };

  const desktopTitle =
    selectedDate.toDateString() === new Date().toDateString()
      ? 'Today'
      : selectedDate.toLocaleDateString('en-GB', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        });

  return (
    <>
      <input
        ref={dateInputRef}
        type="date"
        value={selectedDate.toISOString().slice(0, 10)}
        onChange={(event) => {
          const picked = new Date(event.target.value);
          if (!Number.isNaN(picked.getTime())) {
            picked.setHours(0, 0, 0, 0);
            setSelectedDate(picked);
          }
        }}
        className="sr-only"
        aria-label="Pick date"
      />

      <section className="relative md:mt-4 md:hidden">
        <div className="rounded-xl bg-[#181921] md:bg-[#1D1E2B] px-3 py-2">
        <div className="flex gap-2 overflow-x-auto py-2 pr-16 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {dateItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setSelectedDate(item.dateObj)}
              className={`min-w-[72px] rounded-xl px-3 py-2 text-left ${
                item.active
                  ? 'bg-white/5 text-emerald-300 ring-emerald-400/40'
                  : 'text-slate-400'
              }`}
            >
              <p className="text-[11px] uppercase">{item.day}</p>
              <p className="text-xs">{item.date}</p>
            </button>
          ))}
        </div>
        </div>
        <button
          type="button"
          onClick={openDatePicker}
          aria-label="Pick a specific date"
          className="absolute top-[16px] right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 shadow-lg shadow-black/30"
        >
          <img src={calendarIcon} alt="" aria-hidden="true" className="h-6 w-6" />
        </button>
      </section>

      <section className="mt-4 hidden rounded-xl border border-slate-800 bg-[#1D1E2B] px-4 py-3 md:block">
        <div className="flex items-center justify-between text-slate-400">
          <button
            type="button"
            onClick={() => shiftSelectedDate(-1)}
            aria-label="Previous date"
            className="text-3xl leading-none text-slate-300 mb-1"
          >
            ‹
          </button>
          <p className="inline-flex items-center gap-2 text-xl font-semibold text-slate-100">
            <button type="button" onClick={openDatePicker} aria-label="Pick a specific date" className="inline-flex items-center">
              <img src={calendarIconWhite} alt="" aria-hidden="true" className="h-5 w-5 mt-1 opacity-90 text-white" />
            </button>
            {desktopTitle}
          </p>
          <button
            type="button"
            onClick={() => shiftSelectedDate(1)}
            aria-label="Next date"
            className="text-3xl leading-none text-slate-300 mb-1"
          >
            ›
          </button>
        </div>
      </section>
    </>
  );
}
