export type DateItem = {
  day: string;
  date: string;
  active?: boolean;
};

function getOffsetDate(offset: number): Date {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date;
}

function formatDay(date: Date, isToday: boolean): string {
  if (isToday) {
    return 'Today';
  }

  return date
    .toLocaleDateString('en-GB', { weekday: 'short' })
    .replace('.', '')
    .toUpperCase();
}

function formatDate(date: Date): string {
  return date
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    .replace('.', '')
    .toUpperCase();
}

export const TOP_NAV_ITEMS = ['Live', 'Matches', 'Standings', 'Teams', 'Comparison', 'Statistics', 'Venues'];

export const DATE_ITEMS: DateItem[] = [-2, -1, 0, 1, 2].map((offset) => {
  const date = getOffsetDate(offset);
  const isToday = offset === 0;

  return {
    day: formatDay(date, isToday),
    date: formatDate(date),
    active: isToday || undefined,
  };
});

export const FILTER_TABS = [
  { label: 'All', count: 6, active: true },
  { label: 'Live', count: 4 },
  { label: 'Favorites', count: 2 },
];

export const LIVE_STATUSES = ['1H', '2H', 'HT', 'Live'];
export const FINISHED_STATUSES = ['FT', 'AET', 'PEN'];
