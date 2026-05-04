import { isPhaseSeparator, type TimelineRow } from '../../hooks/useMatchDetails';
import { PhaseSeparatorRow } from './MatchEventsTimeline';
import { EventRow } from './MatchEventsTimelineEventRow';

type EventsBoardProps = {
  rows: TimelineRow[];
};

export function EventsBoard({ rows }: EventsBoardProps) {
  if (!rows.length) {
    return (
      <section className="rounded-xl border border-slate-800 bg-[#1D1E2B] p-4 text-sm text-slate-300">
        No event timeline data is available for this match.
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-800 bg-[#1D1E2B] px-4 py-4">
      <h2 className="text-xl font-medium text-slate-100">Events</h2>
      <div className="mt-4 pt-2">
        <div className="space-y-1">
          {rows.map((row) =>
            isPhaseSeparator(row) ? (
              <PhaseSeparatorRow key={row.id} label={row.label} />
            ) : (
              <EventRow key={row.id} event={row} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
