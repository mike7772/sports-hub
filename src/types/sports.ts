export interface SportsDbEvent {
  idEvent: string;
  strEvent: string;
  strLeague?: string;
  strHomeTeam?: string;
  strAwayTeam?: string;
  intHomeScore?: string | null;
  intAwayScore?: string | null;
  strStatus?: string;
  strProgress?: string;
  dateEvent?: string;
  strTime?: string;
  strTimestamp?: string;
  strVenue?: string;
  strHomeTeamBadge?: string;
  strAwayTeamBadge?: string;
  strHomeGoalDetails?: string;
  strAwayGoalDetails?: string;
  strHomeRedCards?: string;
  strAwayRedCards?: string;
  strHomeYellowCards?: string;
  strAwayYellowCards?: string;
  strHomeLineupSubstitutes?: string;
  strAwayLineupSubstitutes?: string;
  strHomeProgressTag?: 'AGG' | 'PEN' | null;
  strAwayProgressTag?: 'AGG' | 'PEN' | null;
  strCountry?: string;
}

export interface SportsDbListResponse {
  events: SportsDbEvent[] | null;
}
