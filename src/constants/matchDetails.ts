export const MATCH_TABS = ['Details', 'Odds', 'Lineups', 'Events', 'Stats', 'Standings'];

export const EVENT_TYPE_LABELS = {
  goal: 'Goal',
  yellow: 'Yellow Card',
  red: 'Red Card',
  substitution: 'Substitution',
  corner: 'Corner',
  injury: 'Injury',
  hitPost: 'Hit post',
} as const;

export const EVENT_TYPE_MARKERS = {
  goal: '⚽',
  yellow: '🟨',
  red: '🟥',
  substitution: '⇄',
  corner: '🚩',
  injury: '🩹',
  hitPost: '〰',
} as const;
