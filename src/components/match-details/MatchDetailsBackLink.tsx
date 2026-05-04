import { Link } from 'react-router-dom';

import { ROUTES } from '../../constants/routes';

type MatchDetailsBackLinkProps = {
  leagueLabel?: string;
};

export function MatchDetailsBackLink({ leagueLabel }: MatchDetailsBackLinkProps) {
  return (
    <Link to={ROUTES.fixtures} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
      <span aria-hidden="true">←</span>
      <span>{leagueLabel ?? 'English Premier League'}</span>
    </Link>
  );
}
