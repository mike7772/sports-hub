import type { SportsDbEvent } from '../../types/sports';
import { formatMatchDate, formatScore } from '../../utils/matchDetails';
import { CrestCardBadges } from './CrestCardBadges';
import { MatchTabs } from './MatchTabs';

type MatchHeaderCardProps = {
  match: SportsDbEvent;
  homeYellowCards?: number;
  homeRedCards?: number;
  awayYellowCards?: number;
  awayRedCards?: number;
};

export function MatchHeaderCard({
  match,
  homeYellowCards,
  homeRedCards,
  awayYellowCards,
  awayRedCards,
}: MatchHeaderCardProps) {
  const normalizedStatus = (match.strStatus || '').trim().toUpperCase();
  const isFullTime = normalizedStatus === 'FT' || normalizedStatus === 'FULLTIME';
  const statusLabel = isFullTime ? 'Finished' : match.strStatus || 'NS';

  return (
    <section className="rounded-xl border border-slate-800 bg-[#1D1E2B] px-4 pt-4">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-6 mb-8">
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <img
              src={match.strHomeTeamBadge ?? 'https://placehold.co/54x54/1e293b/94a3b8?text=H'}
              alt={match.strHomeTeam ?? 'Home team'}
              className="h-12 w-12 rounded-full bg-slate-800 md:h-14 md:w-14"
            />
            <CrestCardBadges yellow={homeYellowCards} red={homeRedCards} side="home" />
          </div>
          <p className="text-center text-base text-slate-100">{match.strHomeTeam ?? 'Home'}</p>
        </div>

        <div className="text-center">
          <p className="text-xs uppercase tracking-wide text-slate-400">{formatMatchDate(match.dateEvent)}</p>
          <p className="mt-1 text-4xl font-semibold leading-none text-white">
            {formatScore(match.intHomeScore)} - {formatScore(match.intAwayScore)}
          </p>
          <p
            className={`mt-2 inline-block rounded-md px-2 py-[1px] text-xs font-thin ${
              isFullTime ? 'bg-[#EE5E52] text-white' : 'bg-rose-500/20 text-rose-300'
            }`}
          >
            {statusLabel}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <img
              src={match.strAwayTeamBadge ?? 'https://placehold.co/54x54/1e293b/94a3b8?text=A'}
              alt={match.strAwayTeam ?? 'Away team'}
              className="h-12 w-12 rounded-full bg-slate-800 md:h-14 md:w-14"
            />
            <CrestCardBadges yellow={awayYellowCards} red={awayRedCards} side="away" />
          </div>
          <p className="text-center text-base text-slate-100">{match.strAwayTeam ?? 'Away'}</p>
        </div>
      </div>
      <MatchTabs />
    </section>
  );
}
