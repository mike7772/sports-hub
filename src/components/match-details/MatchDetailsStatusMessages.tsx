type MatchDetailsStatusMessagesProps = {
  loading: boolean;
  error: string | null;
  showNotFound: boolean;
};

export function MatchDetailsStatusMessages({ loading, error, showNotFound }: MatchDetailsStatusMessagesProps) {
  return (
    <>
      {loading && (
        <p className="mt-4 rounded-xl border border-slate-800 bg-[#181921] p-4 text-slate-300">Loading match details...</p>
      )}

      {!loading && error && (
        <p className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-rose-200">{error}</p>
      )}

      {showNotFound && (
        <p className="mt-4 rounded-xl border border-slate-800 bg-[#181921] p-4 text-slate-300">Match not found.</p>
      )}
    </>
  );
}
