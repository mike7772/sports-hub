import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FINISHED_STATUSES, LIVE_STATUSES } from '../../constants/fixtures';
import { ROUTES } from '../../constants/routes';
import type { LeagueGroup } from '../../utils/fixtures';
import {
  formatKickoffTime,
  formatScore,
  getBracketScores,
  getCardCount,
  getLiveMinuteLabel,
  hasFixtureValue,
} from '../../utils/fixtures';
import { TeamBadge } from './TeamBadge';

type LeagueBlockProps = {
  league: LeagueGroup;
};

export function LeagueBlock({ league }: LeagueBlockProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section className="rounded-xl bg-[#1D1E2B] [font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif]">
      <header>
        <button
          type="button"
          onClick={() => setIsExpanded((previous) => !previous)}
          aria-expanded={isExpanded}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <h2 className="text-xl font-medium text-slate-200">{league.name}</h2>
          <span className={`text-2xl text-slate-300 transition-transform ${isExpanded ? 'rotate-0' : 'rotate-90'}`}>›</span>
        </button>
      </header>

      {isExpanded ? <div className="space-y-2 px-3 pb-3">
        {league.events.slice(0, 4).map((event) => (
          (() => {
            const status = (event.strStatus || '').trim().toUpperCase();
            const isHalfTime = status === 'HT';
            const isLive = LIVE_STATUSES.map((entry) => entry.toUpperCase()).includes(status);
            const hasScore = hasFixtureValue(event.intHomeScore) || hasFixtureValue(event.intAwayScore);
            const isFinished = FINISHED_STATUSES.map((entry) => entry.toUpperCase()).includes(status) || (hasScore && !isLive);
            const isUpcoming = !isLive && !isFinished;

            const liveMinuteLabel = getLiveMinuteLabel(event.strProgress, event.strStatus);
            const displayStatus = isFinished
              ? 'FT'
              : isHalfTime
                ? 'HT'
                : isLive
                  ? liveMinuteLabel || 'LIVE'
                  : formatKickoffTime(event.strTime, event.strTimestamp);
            const sideTone = isFinished
              ? 'bg-rose-400'
              : isLive
                ? 'bg-[#00FFA5]'
                : 'bg-slate-500/60';
            const rowHighlightTone = 'from-emerald-400/45 via-emerald-300/20 to-transparent';

            const bracketScores = getBracketScores(event.strProgress);
            const normalizedProgress = (event.strProgress || '').toUpperCase();

            const hasAgg = normalizedProgress.includes('AGG');
            const aggregateHome = bracketScores ? Number(bracketScores[0]) : Number.NaN;
            const aggregateAway = bracketScores ? Number(bracketScores[1]) : Number.NaN;
            const homeWinsAggregate = hasAgg && Number.isFinite(aggregateHome) && Number.isFinite(aggregateAway) && aggregateHome > aggregateAway;
            const awayWinsAggregate = hasAgg && Number.isFinite(aggregateHome) && Number.isFinite(aggregateAway) && aggregateAway > aggregateHome;

            const homeProgressTag = homeWinsAggregate ? 'AGG' : (event.strHomeProgressTag ?? null);
            const awayProgressTag = awayWinsAggregate ? 'AGG' : (event.strAwayProgressTag ?? null);
            const homeRedCards = getCardCount(event.strHomeRedCards);
            const awayRedCards = getCardCount(event.strAwayRedCards);

            return (
              <Link
                to={ROUTES.matchDetails(event.idEvent)}
                key={event.idEvent}
                className="relative block h-[64px] overflow-hidden px-3 py-1 transition hover:bg-slate-800/30 after:absolute after:bottom-0 after:left-3 after:right-0 after:h-px after:bg-slate-800/80 after:content-['']"
              >
                {isLive ? (
                  <div
                    className={`pointer-events-none absolute left-[12px] top-2 bottom-2 z-0 w-[14%] rounded-md bg-gradient-to-r ${rowHighlightTone}`}
                  />
                ) : null}
                <div className="relative z-10 grid h-full grid-cols-[36px_1fr_auto_12px] items-center gap-2">
                  <div className="relative flex h-full items-center justify-center rounded-sm pl-4">
                    <span className={`absolute left-0 top-1 h-[calc(100%-8px)] w-[3px] rounded-full ${sideTone}`} />
                    <span className={`text-sm text-start font-medium ${isFinished ? 'text-rose-400' : isLive ? 'text-emerald-300' : 'text-slate-200'}`}>
                      {displayStatus}
                    </span>
                  </div>

                  <div className="space-y-1 overflow-hidden rounded-md px-3 py-1">
                    <div className="flex items-center gap-2 overflow-visible md:overflow-hidden">
                      <TeamBadge src={event.strHomeTeamBadge} alt={event.strHomeTeam ?? 'Home team'} />
                      <p className="whitespace-nowrap text-[15px] leading-none text-slate-100 md:truncate md:text-[16px]">
                        {event.strHomeTeam ?? 'Home'}
                      </p>
                      {homeProgressTag ? (
                        <span className="shrink-0 rounded-full bg-[#20304f] px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                          ✓ {homeProgressTag}
                        </span>
                      ) : null}
                      {homeRedCards > 0 ? <span className="shrink-0 text-[11px] leading-none">{'🟥'.repeat(homeRedCards)}</span> : null}
                    </div>
                    <div className="flex items-center gap-2 overflow-visible md:overflow-hidden">
                      <TeamBadge src={event.strAwayTeamBadge} alt={event.strAwayTeam ?? 'Away team'} />
                      <p className="whitespace-nowrap text-[15px] leading-none text-slate-200 md:truncate md:text-[16px]">
                        {event.strAwayTeam ?? 'Away'}
                      </p>
                      {awayProgressTag ? (
                        <span className="shrink-0 rounded-full bg-[#20304f] px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                          ✓ {awayProgressTag}
                        </span>
                      ) : null}
                      {awayRedCards > 0 ? <span className="shrink-0 text-[11px] leading-none">{'🟥'.repeat(awayRedCards)}</span> : null}
                    </div>
                  </div>

                  <div className="w-10 mr-3 space-y-1 text-right text-[15px] font-semibold leading-none text-white">
                    <p className="mb-2">
                      {isUpcoming ? (
                        ''
                      ) : (
                        <>
                          {isFinished && bracketScores ? <span className="text-white/20">[{bracketScores[0]}] </span> : null}
                          {formatScore(event.intHomeScore)}
                        </>
                      )}
                    </p>
                    <p>
                      {isUpcoming
                        ? ''
                        : (
                        <> 
                          {isFinished && bracketScores ? <span className="text-white/20">[{bracketScores[1]}] </span> : null}
                          {formatScore(event.intAwayScore)}
                        </>
                      )}
                    </p>
                  </div>

                  <span className="text-slate-300">⋮</span>
              </div>
              </Link>
            );
          })()
        ))}
      </div> : null}
    </section>
  );
}
