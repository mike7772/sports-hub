import type { SportsDbEvent } from '../../types/sports';
import type { TimelineRow } from '../../hooks/useMatchDetails';
import { EventsBoard } from './EventsBoard';
import { MatchHeaderCard } from './MatchHeaderCard';

type MatchDetailsContentProps = {
  match: SportsDbEvent;
  timeline: TimelineRow[];
  homeYellowCards: number;
  homeRedCards: number;
  awayYellowCards: number;
  awayRedCards: number;
};

export function MatchDetailsContent({
  match,
  timeline,
  homeYellowCards,
  homeRedCards,
  awayYellowCards,
  awayRedCards,
}: MatchDetailsContentProps) {
  return (
    <section className="mt-4 space-y-3">
      <MatchHeaderCard
        match={match}
        homeYellowCards={homeYellowCards}
        homeRedCards={homeRedCards}
        awayYellowCards={awayYellowCards}
        awayRedCards={awayRedCards}
      />
      <EventsBoard rows={timeline} />
    </section>
  );
}
