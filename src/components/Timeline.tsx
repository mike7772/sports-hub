import type { MatchTimelineEvent } from '../hooks/useMatchDetails';

type TimelineProps = {
  events: MatchTimelineEvent[];
};

const eventColors: Record<MatchTimelineEvent['type'], string> = {
  goal: 'bg-emerald-500',
  yellow: 'bg-amber-400',
  red: 'bg-rose-500',
  substitution: 'bg-sky-500',
  corner: 'bg-indigo-500',
  injury: 'bg-orange-500',
  hitPost: 'bg-violet-500',
};

const eventLabel: Record<MatchTimelineEvent['type'], string> = {
  goal: 'Goal',
  yellow: 'Yellow Card',
  red: 'Red Card',
  substitution: 'Substitution',
  corner: 'Corner',
  injury: 'Injury',
  hitPost: 'Hit post',
};

export function Timeline({ events }: TimelineProps) {
  if (!events.length) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-300">
        No detailed timeline data is available for this event.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="relative space-y-5 before:absolute before:bottom-0 before:left-1/2 before:top-0 before:w-px before:-translate-x-1/2 before:bg-slate-700">
        {events.map((event) => (
          <article
            key={event.id}
            className={`relative flex w-full ${event.side === 'home' ? 'justify-start pr-8' : 'justify-end pl-8'}`}
          >
            <div className="w-[calc(50%-16px)] rounded-xl border border-slate-700 bg-slate-800/80 p-3">
              <p className="text-xs text-slate-400">{eventLabel[event.type]}</p>
              <p className="mt-1 text-sm text-slate-100">{event.text}</p>
            </div>
            <span
              className={`absolute left-1/2 top-4 h-3 w-3 -translate-x-1/2 rounded-full ${eventColors[event.type]}`}
              aria-hidden="true"
            />
          </article>
        ))}
      </div>
    </div>
  );
}
