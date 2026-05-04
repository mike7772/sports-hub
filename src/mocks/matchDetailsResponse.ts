import arsenalLogo from '../assets/Arsenal.svg';
import liverpoolLogo from '../assets/liverpool.svg';

export type TeamSide = 'home' | 'away';

export type MatchDetailsResponse = {
  event: {
    id: string;
    league: string;
    homeTeam: string;
    awayTeam: string;
    homeTeamBadge: string;
    awayTeamBadge: string;
    date: string;
    /** Local kickoff clock, e.g. "13:00" (shown on timeline) */
    kickoffTime: string;
    /** Match state for timeline phase labels */
    status: 'FT' | 'LIVE' | 'HT' | 'NS';
    score: {
      fulltime: { home: number; away: number };
      halftime: { home: number; away: number };
    };
  };
  goals: Array<{
    minute: number;
    team: TeamSide;
    scorer: string;
    assist: string | null;
  }>;
  substitutions: Array<{
    minute: number;
    team: TeamSide;
    player_in: string;
    player_out: string;
  }>;
  cards: Array<{
    minute: number;
    team: TeamSide;
    player: string;
    type: 'yellow' | 'red';
  }>;
  injuries: Array<{
    minute: number;
    team: TeamSide;
    player: string;
  }>;
  corners: {
    home: Array<{ minute: number | string }>;
    away: Array<{ minute: number | string }>;
  };
  hitPost: Array<{
    minute: number | string;
    team: TeamSide;
    player: string;
  }>;
};

export const MATCH_DETAILS_RESPONSE: MatchDetailsResponse = {
  event: {
    id: '123456',
    league: 'English Premier League',
    homeTeam: 'Arsenal',
    awayTeam: 'Liverpool',
    homeTeamBadge: arsenalLogo,
    awayTeamBadge: liverpoolLogo,
    date: '2024-08-11',
    kickoffTime: '13:00',
    status: 'FT',
    score: {
      fulltime: {
        home: 2,
        away: 1,
      },
      halftime: {
        home: 1,
        away: 0,
      },
    },
  },
  goals: [
    {
      minute: 12,
      team: 'home',
      scorer: 'Gyokeres',
      assist: 'Odegaard',
    },
    {
      minute: 55,
      team: 'home',
      scorer: 'Saka',
      assist: null,
    },
    {
      minute: 88,
      team: 'away',
      scorer: 'Ekitike',
      assist: 'Salah',
    },
  ],
  substitutions: [
    {
      minute: 67,
      team: 'home',
      player_in: 'Rice',
      player_out: 'Zubemendi',
    },
    {
      minute: 67,
      team: 'away',
      player_in: 'Frimpong',
      player_out: 'Robertson',
    },
    {
      minute: 89,
      team: 'home',
      player_in: 'Gyokeres',
      player_out: 'Odegaard',
    },
  ],
  cards: [
    {
      minute: 34,
      team: 'away',
      player: 'Konate',
      type: 'yellow',
    },
    {
      minute: 44,
      team: 'home',
      player: 'Gabriel',
      type: 'yellow',
    },
    {
      minute: 78,
      team: 'home',
      player: 'Saliba',
      type: 'yellow',
    },
    {
      minute: 66,
      team: 'away',
      player: 'Van Dijk',
      type: 'red',
    },
  ],
  injuries: [
    {
      minute: 44,
      team: 'away',
      player: 'Jones',
    },
  ],
  corners: {
    /** Arsenal (home): 1st–4th corner minutes */
    home: [{ minute: 36 }, { minute: '45+2' }, { minute: 52 }, { minute: 74 }],
    /** Liverpool (away): 1st–3rd corner minutes */
    away: [{ minute: 3 }, { minute: 16 }, { minute: 48 }],
  },
  hitPost: [
    {
      minute: 25,
      team: 'home',
      player: 'Gyokeres',
    },
  ],
};
