import { useEffect, useMemo, useState } from 'react';
import type { SportsDbEvent } from '../types/sports';
import { MATCH_DETAILS_RESPONSE } from '../mocks/matchDetailsResponse';
import type { MatchDetailsResponse } from '../mocks/matchDetailsResponse';

export type MatchTimelineEvent = {
  id: string;
  side: 'home' | 'away';
  type: 'goal' | 'yellow' | 'red' | 'substitution' | 'corner' | 'injury' | 'hitPost';
  text: string;
  playerIn?: string;
  playerOut?: string;
  scorer?: string;
  assist?: string | null;
};

export type MatchPhaseSeparator = {
  kind: 'phase';
  id: string;
  phase: 'kickoff' | 'halftime' | 'fulltime';
  label: string;
};

export type TimelineRow = MatchTimelineEvent | MatchPhaseSeparator;

export function isPhaseSeparator(row: TimelineRow): row is MatchPhaseSeparator {
  return 'kind' in row && row.kind === 'phase';
}

function ordinalSuffix(n: number): string {
  const abs = Math.abs(n);
  const teen = abs % 100 >= 11 && abs % 100 <= 13;

  if (teen) {
    return `${n}th`;
  }

  const mod10 = abs % 10;

  if (mod10 === 1) {
    return `${n}st`;
  }
  if (mod10 === 2) {
    return `${n}nd`;
  }
  if (mod10 === 3) {
    return `${n}rd`;
  }

  return `${n}th`;
}

function minutePrefix(minute: number | string): string {
  const s = typeof minute === 'number' ? String(minute) : minute.trim();

  return `${s}'`;
}

function minuteSortKeyFromTimelineText(text: string): number {
  const match = text.trim().match(/^(\d+)\s*'?(\+(\d+))?/);
  if (!match) {
    return -1;
  }

  const base = Number(match[1]);
  const added = match[3] ? Number(match[3]) : 0;
  if (!Number.isFinite(base)) {
    return -1;
  }

  return base + added / 100;
}

/** Broadcast convention: minute 46+ is second half; 45+X stays first half. */
const SECOND_HALF_MINUTE_THRESHOLD = 46;

function appendPhaseSeparatedTimeline(details: MatchDetailsResponse, sortedDesc: MatchTimelineEvent[]): TimelineRow[] {
  const { event } = details;
  const kickoffLabel = event.kickoffTime?.trim()
    ? `Kick Off - ${event.kickoffTime.trim()}`
    : 'Kick Off';
  const ht = event.score.halftime;
  const halftimeLabel = `Half Time ${ht.home}-${ht.away}`;
  const ft = event.score.fulltime;
  const fullTimeLabel = `Full Time ${ft.home}-${ft.away}`;
  const out: TimelineRow[] = [];

  if (event.status === 'FT') {
    out.push({ kind: 'phase', id: 'phase-ft', phase: 'fulltime', label: fullTimeLabel });
  }

  let idx = 0;

  while (idx < sortedDesc.length) {
    const minuteKey = minuteSortKeyFromTimelineText(sortedDesc[idx].text);
    if (!Number.isFinite(minuteKey) || minuteKey >= SECOND_HALF_MINUTE_THRESHOLD) {
      out.push(sortedDesc[idx]);
      idx += 1;
      continue;
    }
    break;
  }

  out.push({ kind: 'phase', id: 'phase-ht', phase: 'halftime', label: halftimeLabel });

  while (idx < sortedDesc.length) {
    out.push(sortedDesc[idx]);
    idx += 1;
  }

  out.push({ kind: 'phase', id: 'phase-ko', phase: 'kickoff', label: kickoffLabel });

  return out;
}

export function useMatchDetails(id?: string) {
  const [details, setDetails] = useState<MatchDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('No match id provided');
      return;
    }

    let active = true;

    const fetchMatch = async () => {
      try {
        // const data = await execute<SportsDbListResponse>({
        //   name: 'GET_EVENT_DETAILS_METHOD',
        //   params: { id },
        // });

        if (!active) {
          return;
        }

        setDetails(MATCH_DETAILS_RESPONSE);
        setError(null);
      } catch (err) {
        if (!active) {
          return;
        }

        setError(err instanceof Error ? err.message : 'Unable to fetch match details');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchMatch();

    return () => {
      active = false;
    };
  }, [id]);

  const match = useMemo<SportsDbEvent | null>(() => {
    if (!details) {
      return null;
    }

    return {
      idEvent: details.event.id,
      strEvent: `${details.event.homeTeam} vs ${details.event.awayTeam}`,
      strLeague: details.event.league,
      strHomeTeam: details.event.homeTeam,
      strAwayTeam: details.event.awayTeam,
      strHomeTeamBadge: details.event.homeTeamBadge,
      strAwayTeamBadge: details.event.awayTeamBadge,
      dateEvent: details.event.date,
      intHomeScore: String(details.event.score.fulltime.home),
      intAwayScore: String(details.event.score.fulltime.away),
      strStatus: 'FT',
    };
  }, [details]);

  const timeline = useMemo<TimelineRow[]>(() => {
    if (!details) {
      return [];
    }

    const goals = details.goals.map((event, idx) => ({
      id: `g-${idx}`,
      side: event.team,
      type: 'goal' as const,
      text: `${event.minute}' ${event.scorer}${event.assist ? ` (Assist: ${event.assist})` : ''}`,
      scorer: event.scorer,
      assist: event.assist ?? null,
    }));

    const cards = details.cards.map((event, idx) => ({
      id: `c-${idx}`,
      side: event.team,
      type: event.type,
      text: `${event.minute}' ${event.player}`,
    }));

    const substitutions = details.substitutions.map((event, idx) => ({
      id: `s-${idx}`,
      side: event.team,
      type: 'substitution' as const,
      text: `${event.minute}' ${event.player_in} for ${event.player_out}`,
      playerIn: event.player_in,
      playerOut: event.player_out,
    }));

    const cornerHome = details.corners.home.map((corner, idx) => ({
      id: `corner-h-${idx}`,
      side: 'home' as const,
      type: 'corner' as const,
      text: `${minutePrefix(corner.minute)} ${ordinalSuffix(idx + 1)} corner`,
    }));

    const cornerAway = details.corners.away.map((corner, idx) => ({
      id: `corner-a-${idx}`,
      side: 'away' as const,
      type: 'corner' as const,
      text: `${minutePrefix(corner.minute)} ${ordinalSuffix(idx + 1)} corner`,
    }));

    const injuries = details.injuries.map((event, idx) => ({
      id: `inj-${idx}`,
      side: event.team,
      type: 'injury' as const,
      text: `${minutePrefix(event.minute)} ${event.player} — injury`,
    }));

    const hitPost = details.hitPost.map((event, idx) => ({
      id: `post-${idx}`,
      side: event.team,
      type: 'hitPost' as const,
      text: `${minutePrefix(event.minute)} ${event.player} hit the post`,
    }));

    const merged = [...goals, ...cards, ...substitutions, ...cornerHome, ...cornerAway, ...injuries, ...hitPost];

    const sortedDesc = merged
      .map((event, index) => ({ event, index, minuteKey: minuteSortKeyFromTimelineText(event.text) }))
      .sort((a, b) => {
        if (b.minuteKey !== a.minuteKey) {
          return b.minuteKey - a.minuteKey;
        }

        return a.index - b.index;
      })
      .map(({ event }) => event);

    return appendPhaseSeparatedTimeline(details, sortedDesc);
  }, [details]);

  return {
    details,
    match,
    timeline,
    loading,
    error,
  };
}
