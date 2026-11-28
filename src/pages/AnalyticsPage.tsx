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
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#123D68]">
            LOTTO DATA & ANALYTICS
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Number Analytics
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Explore historical number frequency and draw statistics.
          </p>
        </div>

        <select
          value={selectedGame}
          onChange={(event) => setSelectedGame(event.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-[#123D68] sm:w-64"
        >
          {games.map((game) => (
            <option key={game.slug} value={game.slug}>
              {game.name}
            </option>
          ))}
        </select>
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
