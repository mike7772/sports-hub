import { isPhaseSeparator, type MatchTimelineEvent, type TimelineRow } from '../hooks/useMatchDetails';

export const formatScore = (value?: string | null) => (value && value.trim() !== '' ? value : '-');

export const formatMatchDate = (value?: string) => {
  if (!value) {
    return 'TBD';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });
};

export const extractMinute = (eventText: string) => {
  const match = eventText.match(/(\d+\+?\d*)\s*'?/);
  return match ? `${match[1]}'` : null;
};

/** Strips only the opening match clock (e.g. `52'`, `45+2'`). Avoids eating ordinals inside labels like `5th corner`. */
export const cleanEventText = (eventText: string) => eventText.replace(/^\s*\d+(?:\+\d+)?'\s*/, '').trim();

export function parseSubstitution(event: MatchTimelineEvent): { playerIn: string; playerOut: string } | null {
  if (event.playerIn && event.playerOut) {
    return { playerIn: event.playerIn, playerOut: event.playerOut };
  }

  const stripped = cleanEventText(event.text);
  const matchFor = stripped.match(/^(.+?)\s+for\s+(.+)$/i);
  if (matchFor) {
    return { playerIn: matchFor[1].trim(), playerOut: matchFor[2].trim() };
  }

  return null;
}

export function parseGoalPlayers(event: MatchTimelineEvent): { scorer: string; assist: string | null } | null {
  if (event.scorer) {
    return { scorer: event.scorer, assist: event.assist ?? null };
  }

  const stripped = cleanEventText(event.text);
  const assistMatch = stripped.match(/\(\s*[Aa]ssist\s*:\s*([^)]+)\)\s*$/);
  const assistName: string | null = assistMatch?.[1]?.trim() ?? null;
  let scorerPart = stripped;
  if (assistMatch?.index !== undefined) {
    scorerPart = stripped.slice(0, assistMatch.index).trim();
  }

  scorerPart = scorerPart.replace(/\s*\(\s*[Aa]ssist\s*:\s*[^)]*\)\s*$/i, '').trim();

  const scorer = scorerPart || null;
  if (!scorer) {
    return null;
  }

  return { scorer, assist: assistName };
}

export function parseInjury(event: MatchTimelineEvent): { playerName: string } | null {
  const stripped = cleanEventText(event.text);
  const m = stripped.match(/^(.+?)\s*[—-]\s*injury\s*$/i);
  const name = m?.[1]?.trim();

  return name ? { playerName: name } : stripped ? { playerName: stripped } : null;
}

export function parseHitPost(event: MatchTimelineEvent): { playerName: string } | null {
  const stripped = cleanEventText(event.text);
  const m = stripped.match(/^(.+?)\s+hit\s+the\s+post\s*$/i);
  const name = m?.[1]?.trim();

  return name ? { playerName: name } : null;
}

export const splitTimelineSides = (events: MatchTimelineEvent[]) => {
  const midpoint = Math.ceil(events.length / 2);
  return {
    left: events.slice(0, midpoint),
    right: events.slice(midpoint),
  };
};

export function countCardsFromTimeline(
  rows: TimelineRow[],
  side: 'home' | 'away',
): { yellow: number; red: number } {
  return rows.reduce(
    (counts, row) => {
      if (isPhaseSeparator(row)) {
        return counts;
      }

      if (row.side !== side) {
        return counts;
      }

      if (row.type === 'yellow') {
        return { ...counts, yellow: counts.yellow + 1 };
      }

      if (row.type === 'red') {
        return { ...counts, red: counts.red + 1 };
      }

      return counts;
    },
    { yellow: 0, red: 0 },
  );
}
