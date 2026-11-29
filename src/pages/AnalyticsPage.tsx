import { useState } from "react";
import { Activity, BarChart3, TrendingDown, TrendingUp } from "lucide-react";

import { useGames } from "../hooks/useGames";
import { useFrequency } from "../hooks/useFrequency";

export default function AnalyticsPage() {
  const [selectedGame, setSelectedGame] = useState("6-58");

  const { data: gamesData } = useGames();
  const { data, isLoading, isError } = useFrequency(selectedGame);

  const games =
    gamesData?.data.games.filter((game) => game.type === "combination") ?? [];

  const analytics = data?.data;
  const frequency = analytics?.frequency ?? [];

  const highestCount = Math.max(...frequency.map((item) => item.count), 1);

  return (
    <div className="min-w-0 space-y-8">
      <section className="flex flex-col gap-5">
  {/* Page Heading */}
  <div className="w-full rounded-sm bg-[#123D68] p-6 sm:p-8">
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9B34C]">
      LottoScope Archive
    </p>

    <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
      Number Analytics
    </h1>

    <p className="mt-2 text-sm text-blue-100/80">
      Explore historical number frequency and draw statistics.
    </p>
  </div>

  {/* Game Tabs */}
  <div className="min-w-0">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Select Lotto Game
      </h2>

      <span className="text-xs text-slate-400">
        {games.length} games
      </span>
    </div>

    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex w-max min-w-full flex-nowrap gap-2">
        {games.map((game) => {
          const isActive = selectedGame === game.slug;

          return (
            <button
              key={game.slug}
              type="button"
              onClick={() => setSelectedGame(game.slug)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-sm border px-5 py-2 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? "border-[#123D68] bg-[#123D68] text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#123D68] hover:bg-[#EDF2F6] hover:text-[#123D68]"
              }`}
            >
              {game.name}
            </button>
          );
        })}
      </div>
    </div>
  </div>
</section>

      {isLoading && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading analytics...
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Unable to load analytics. Please try again later.
        </div>
      )}

      {analytics && !isLoading && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Draws Analyzed</p>
                <Activity size={18} className="text-[#123D68]" />
              </div>

              <p className="mt-3 text-3xl font-bold text-slate-900">
                {analytics.totalDraws.toLocaleString()}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Historical draw records
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Most Frequent</p>
                <TrendingUp size={18} className="text-emerald-600" />
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#123D68] text-sm font-bold text-white">
                  {analytics.mostFrequent[0]?.number ?? "—"}
                </span>

                <div>
                  <p className="text-xl font-bold text-slate-900">
                    {analytics.mostFrequent[0]?.count ?? 0} times
                  </p>
                  <p className="text-xs text-slate-400">
                    {analytics.mostFrequent[0]?.percentage ?? 0}% of draws
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Least Frequent</p>
                <TrendingDown size={18} className="text-[#C95750]" />
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C95750] text-sm font-bold text-white">
                  {analytics.leastFrequent[0]?.number ?? "—"}
                </span>

                <div>
                  <p className="text-xl font-bold text-slate-900">
                    {analytics.leastFrequent[0]?.count ?? 0} times
                  </p>
                  <p className="text-xs text-slate-400">
                    {analytics.leastFrequent[0]?.percentage ?? 0}% of draws
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
              <div className="flex items-center gap-2">
                <BarChart3 size={19} className="text-[#123D68]" />
                <h2 className="font-bold text-slate-900">Number Frequency</h2>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Historical appearances of each number across{" "}
                {analytics.totalDraws} draws.
              </p>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              {frequency.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-[36px_minmax(0,1fr)_70px] items-center gap-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#123D68] text-xs font-bold text-white">
                    {item.number}
                  </span>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#E7B943]"
                      style={{
                        width: `${(item.count / highestCount) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums text-slate-800">
                      {item.count}
                    </p>
                    <p className="text-[11px] tabular-nums text-slate-400">
                      {item.percentage}%
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
              <p className="text-xs text-slate-500">
                Frequency describes past results only. It does not indicate
                which numbers are more likely to appear in future draws.
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
