export const ROUTES = {
  fixtures: '/',
  matchDetailsPattern: '/match/:eventId',
  matchDetails: (eventId: string) => `/match/${eventId}`,
} as const;
