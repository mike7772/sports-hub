import { DateStrip } from '../components/fixtures/DateStrip';
import { FilterTabs } from '../components/fixtures/FilterTabs';
import { LeagueBlock } from '../components/fixtures/LeagueBlock';
import { TopNavigation } from '../components/TopNavigation';
import { useFixtures } from '../hooks/useFixtures';
import { groupEventsByLeague } from '../utils/fixtures';

export function FixturesPage() {
  const { events, loading, error } = useFixtures();
  const feed = events;
  const grouped = groupEventsByLeague(feed);

  return (
    <main className="min-h-screen bg-[#181921] text-white">
      <TopNavigation />

      <div className="mx-auto w-full max-w-5xl px-4 py-4 md:px-14 md:py-6">
        <h1 className="hidden md:block text-3xl font-semibold">Matches</h1>

        <DateStrip />
        <FilterTabs />

        <section className="mt-4 space-y-4">
          {loading && <p className="rounded-xl border border-slate-800 bg-[#1D1E2B] p-4 text-slate-300">Loading fixtures...</p>}
          {!loading && error && <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-rose-200">{error}</p>}
          {!loading && !error && !feed.length && (
            <p className="rounded-xl border border-slate-800 bg-[#1D1E2B] p-4 text-slate-300">No fixtures are currently available.</p>
          )}

          {grouped.map((league) => (
            <LeagueBlock key={league.name} league={league} />
          ))}
        </section>
      </div>
    </main>
  );
}
