import type { SportsDbListResponse } from '../types/sports';
import arsenalLogo from '../assets/Arsenal.svg';
import manCityLogo from '../assets/mancity.svg';
import realMadridLogo from '../assets/rm.svg';
import valenciaLogo from '../assets/valencia.svg';
import newcastleLogo from '../assets/Newcastle.svg';
import liverpoolLogo from '../assets/liverpool.svg';
import burnleyLogo from '../assets/burnley.svg';
import manUnitedLogo from '../assets/manutd.svg';
import chelseaLogo from '../assets/chealsea.svg';
import southamptonLogo from '../assets/southampton.svg';
import defaultLogo from '../assets/logo.svg';

export const FIXTURES_RESPONSE: SportsDbListResponse = {
  events: [
    {
      idEvent: 'ucl-1',
      strEvent: 'Arsenal vs Valencia',
      strLeague: 'UEFA Champions League',
      strHomeTeam: 'Arsenal',
      strAwayTeam: 'Valencia',
      intHomeScore: '2',
      intAwayScore: '1',
      strStatus: 'FT',
      strProgress: 'AGG [2] [0]',
      strHomeProgressTag: 'AGG',
      strHomeTeamBadge: arsenalLogo,
      strAwayTeamBadge: valenciaLogo,
      strTimestamp: '2026-08-01T18:00:00',
      strTime: '18:00:00+00:00',
      dateEvent: '2026-08-01',
    },
    {
      idEvent: 'ucl-2',
      strEvent: 'Real Madrid vs Leicester City',
      strLeague: 'UEFA Champions League',
      strHomeTeam: 'Real Madrid',
      strAwayTeam: 'Leicester City',
      intHomeScore: '1',
      intAwayScore: '3',
      strStatus: 'FT',
      strProgress: 'PEN [3] [1]',
      strHomeRedCards: '1',
      strAwayProgressTag: 'PEN',
      strHomeTeamBadge: realMadridLogo,
      strAwayTeamBadge: defaultLogo,
      strTimestamp: '2026-08-01T20:00:00',
      strTime: '20:00:00+00:00',
      dateEvent: '2026-08-01',
    },
    {
      idEvent: 'epl-1',
      strEvent: 'Arsenal vs Manchester City',
      strLeague: 'English Premier League',
      strHomeTeam: 'Arsenal',
      strAwayTeam: 'Manchester City',
      intHomeScore: '4',
      intAwayScore: '1',
      strStatus: '1H',
      strProgress: "63'",
      strHomeTeamBadge: arsenalLogo,
      strAwayTeamBadge: manCityLogo,
      strTimestamp: '2026-08-02T19:00:00',
      strTime: '19:00:00+00:00',
      dateEvent: '2026-08-02',
    },
    {
      idEvent: 'epl-2',
      strEvent: 'Newcastle United vs Liverpool',
      strLeague: 'English Premier League',
      strHomeTeam: 'Newcastle United',
      strAwayTeam: 'Liverpool',
      intHomeScore: '0',
      intAwayScore: '1',
      strStatus: 'HT',
      strProgress: 'HT',
      strHomeTeamBadge: newcastleLogo,
      strAwayTeamBadge: liverpoolLogo,
      strTimestamp: '2026-08-02T16:30:00',
      strTime: '16:30:00+00:00',
      dateEvent: '2026-08-02',
    },
    {
      idEvent: 'epl-3',
      strEvent: 'Burnley vs Manchester United',
      strLeague: 'English Premier League',
      strHomeTeam: 'Burnley',
      strAwayTeam: 'Manchester United',
      intHomeScore: null,
      intAwayScore: null,
      strHomeTeamBadge: burnleyLogo,
      strAwayTeamBadge: manUnitedLogo,
      strTimestamp: '2026-08-02T23:00:00',
      strTime: '23:00:00+00:00',
      dateEvent: '2026-08-02',
    },
    {
      idEvent: 'epl-4',
      strEvent: 'Chelsea vs Southampton',
      strLeague: 'English Premier League',
      strHomeTeam: 'Chelsea',
      strAwayTeam: 'Southampton',
      intHomeScore: null,
      intAwayScore: null,
      strHomeTeamBadge: chelseaLogo,
      strAwayTeamBadge: southamptonLogo,
      strTimestamp: '2026-08-02T23:00:00',
      strTime: '23:00:00+00:00',
      dateEvent: '2026-08-02',
    },
  ],
};
