import { Link } from 'react-router-dom';
import type { SportsDbEvent } from '../types/sports';

type MatchCardProps = {
  event: SportsDbEvent;
};

const score = (value?: string | null) => (value && value.trim() !== '' ? value : '-');

export function MatchCard({ event }: MatchCardProps) {
  return (
    <Link
      to={`/match/${event.idEvent}`}
      className="block rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700 hover:bg-slate-800/80"
    >
      <div className="mb-5 flex items-center justify-between text-xs text-slate-400">
        <span>{event.strLeague ?? 'League'}</span>
        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-emerald-300">
          {event.strStatus || 'NS'}
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={event.strHomeTeamBadge ?? 'https://placehold.co/40x40/1e293b/94a3b8?text=H'}
              alt={event.strHomeTeam ?? 'Home team'}
              className="h-10 w-10 rounded-full bg-slate-800 object-cover"
            />
            <p className="text-sm font-medium text-slate-100">{event.strHomeTeam ?? 'Home'}</p>
          </div>
          <p className="text-xl font-semibold text-white">{score(event.intHomeScore)}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={event.strAwayTeamBadge ?? 'https://placehold.co/40x40/1e293b/94a3b8?text=A'}
              alt={event.strAwayTeam ?? 'Away team'}
              className="h-10 w-10 rounded-full bg-slate-800 object-cover"
            />
            <p className="text-sm font-medium text-slate-100">{event.strAwayTeam ?? 'Away'}</p>
          </div>
          <p className="text-xl font-semibold text-white">{score(event.intAwayScore)}</p>
        </div>
      </div>
    </Link>
  );
}
