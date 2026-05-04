type CrestCardBadgesProps = {
  yellow?: number;
  red?: number;
  side: 'home' | 'away';
};

export function CrestCardBadges({ yellow, red, side }: CrestCardBadgesProps) {
  const yellowCount = yellow ?? 0;
  const redCount = red ?? 0;

  if (yellowCount === 0 && redCount === 0) {
    return null;
  }

  const anchor =
    side === 'home'
      ? 'pointer-events-none absolute top-0 right-0 z-10 translate-x-full pl-1'
      : 'pointer-events-none absolute top-0 left-0 z-10 -translate-x-full pr-1';

  return (
    <div className={anchor}>
      <div className={side === 'home' ? 'flex flex-row items-center justify-end gap-0.5' : 'flex flex-row items-center justify-start gap-0.5'}>
        {yellowCount > 0 ? (
          <span className="inline-flex min-w-[14px] items-center justify-center rounded-[3px] bg-amber-300 px-[2px] py-[2px] text-[10px] font-bold leading-none text-slate-900 shadow-[0_1px_0_rgba(0,0,0,0.35)]">
            {yellowCount}
          </span>
        ) : null}
        {redCount > 0 ? (
          <span className="inline-flex min-w-[14px] items-center justify-center rounded-[3px] bg-rose-600 px-[2px] py-[2px] text-[10px] font-bold leading-none text-white shadow-[0_1px_0_rgba(0,0,0,0.35)]">
            {redCount}
          </span>
        ) : null}
      </div>
    </div>
  );
}
