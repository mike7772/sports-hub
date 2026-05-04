import { useParams } from 'react-router-dom';

import { MatchDetailsBackLink } from '../components/match-details/MatchDetailsBackLink';
import { MatchDetailsContent } from '../components/match-details/MatchDetailsContent';
import { MatchDetailsStatusMessages } from '../components/match-details/MatchDetailsStatusMessages';
import { TopNavigation } from '../components/TopNavigation';
import { useMatchDetails } from '../hooks/useMatchDetails';
import { countCardsFromTimeline } from '../utils/matchDetails';

export function MatchDetailsPage() {
  const { eventId } = useParams();
  const { match, timeline, loading, error } = useMatchDetails(eventId);
  const homeCards = match ? countCardsFromTimeline(timeline, 'home') : { yellow: 0, red: 0 };
  const awayCards = match ? countCardsFromTimeline(timeline, 'away') : { yellow: 0, red: 0 };

  return (
    <main className="min-h-screen bg-[#181921] text-white">
      <TopNavigation />
      <div className="mx-auto w-full max-w-3xl px-4 py-4 md:px-6 md:py-6">
        <MatchDetailsBackLink leagueLabel={match?.strLeague} />
        <MatchDetailsStatusMessages
          loading={loading}
          error={error}
          showNotFound={!loading && !error && !match}
        />

        {match && (
          <MatchDetailsContent
            match={match}
            timeline={timeline}
            homeYellowCards={homeCards.yellow}
            homeRedCards={homeCards.red}
            awayYellowCards={awayCards.yellow}
            awayRedCards={awayCards.red}
          />
        )}
      </div>
    </main>
  );
}
