import type { SportsDbEvent } from '../types/sports';
import { FINISHED_STATUSES, LIVE_STATUSES } from '../constants/fixtures';

export type LeagueGroup = {
  name: string;
  events: SportsDbEvent[];
};

export const formatScore = (value?: string | null) => (value && value.trim() !== '' ? value : '-');

export const hasFixtureValue = (value?: string | null) => Boolean(value && value.trim() !== '');

export const getCardCount = (value?: string | null): number => {
  if (!hasFixtureValue(value)) {
    return 0;
  }

  const trimmed = value!.trim();
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed);
  }

  const entries = trimmed
    .split(/[,;|]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);

  return entries.length || 1;
};

export function getBracketScores(progress?: string): [string, string] | null {
  if (!progress) return null;

  const bracketMatches = [...progress.matchAll(/\[(\d+)\]/g)].map((match) => match[1]);
  if (bracketMatches.length >= 2) {
    return [bracketMatches[0], bracketMatches[1]];
  }

  const genericMatches = [...progress.matchAll(/\b(\d+)\b/g)].map((match) => match[1]);
  if (genericMatches.length >= 2) {
    return [genericMatches[0], genericMatches[1]];
  }

  return null;
}

export function formatKickoffTime(rawTime?: string, rawTimestamp?: string): string {
  const timeMatch = rawTime?.match(/(\d{1,2}):(\d{2})/);
  if (timeMatch) {
    const hours = timeMatch[1].padStart(2, '0');
    const minutes = timeMatch[2];
    return `${hours}:${minutes}`;
  }

  if (rawTimestamp) {
    const date = new Date(rawTimestamp);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
    }
  }

  return 'NS';
}

export function getLiveMinuteLabel(progress?: string, status?: string): string | null {
  const candidate = `${progress ?? ''} ${status ?? ''}`;
  const minuteMatch = candidate.match(/(\d{1,3})\s*'?/);
  if (!minuteMatch) {
    return null;
  }

  return `${minuteMatch[1]}'`;
}

export const getStatusTone = (status?: string) => {
  if (!status) {
    return 'text-slate-400';
  }

  if (FINISHED_STATUSES.includes(status)) {
    return 'text-rose-400';
  }

  if (LIVE_STATUSES.includes(status)) {
    return 'text-emerald-300';
  }

  return 'text-slate-400';
};

export const groupEventsByLeague = (events: SportsDbEvent[]) =>
  events.reduce<LeagueGroup[]>((acc, event) => {
    const leagueName = event.strLeague || 'League';
    const existing = acc.find((group) => group.name === leagueName);

    if (existing) {
      existing.events.push(event);
      return acc;
    }

    acc.push({ name: leagueName, events: [event] });
    return acc;
  }, []);
