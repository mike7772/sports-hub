import { useEffect, useMemo, useState } from 'react';
import type { SportsDbEvent, SportsDbListResponse } from '../types/sports';
import { FIXTURES_RESPONSE } from '../mocks/fixturesResponse';

const POLL_INTERVAL_MS = 15000;

export function useFixtures() {
  const [events, setEvents] = useState<SportsDbEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const fetchFixtures = async () => {
      try {
        // const data = await execute<SportsDbListResponse>({
        //   name: 'GET_NEXT_FIXTURES_METHOD',
        //   params: { id: LEAGUE_ID, s: SEASON },
        // });

        const data: SportsDbListResponse = FIXTURES_RESPONSE;

        if (!active) {
          return;
        }

        setEvents(data.events ?? []);
        setError(null);
      } catch (err) {
        if (!active) {
          return;
        }

        setError(err instanceof Error ? err.message : 'Unable to fetch fixtures');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchFixtures();
    const interval = window.setInterval(fetchFixtures, POLL_INTERVAL_MS);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const liveEvents = useMemo(
    () => events.filter((event) => ['1H', '2H', 'HT', 'Live'].includes(event.strStatus ?? '')),
    [events],
  );

  return {
    events,
    liveEvents,
    loading,
    error,
  };
}
