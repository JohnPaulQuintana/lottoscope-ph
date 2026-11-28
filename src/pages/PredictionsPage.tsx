import { useState } from "react";
import {
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Info,
  RefreshCw,
  Trophy,
} from "lucide-react";

import { useGames } from "../hooks/useGames";
import { usePredictions } from "../hooks/usePredictions";

const supportedGames = ["6-58", "6-55", "6-49", "6-45", "6-42"];

const breakdownLabels = [
  { key: "frequency", label: "Historical Frequency" },
  { key: "recentFrequency", label: "Recent Frequency" },
  { key: "parity", label: "Odd / Even Balance" },
  { key: "range", label: "Number Range" },
  { key: "sum", label: "Combination Sum" },
] as const;

function LotteryBall({
  number,
  featured = false,
}: {
  number: number;
  featured?: boolean;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border font-bold tabular-nums ${
        featured
          ? "h-11 w-11 border-[#D9B34C] bg-[#E7B943] text-[#102B46] sm:h-12 sm:w-12"
          : "h-9 w-9 border-[#D9E0E8] bg-white text-[#123D68] sm:h-10 sm:w-10"
      }`}
    >
      {number}
    </span>
  );
}

export default function PredictionsPage() {
  const [selectedGame, setSelectedGame] = useState("6-58");
  const [expandedRanking, setExpandedRanking] = useState<number | null>(null);

  const { data: gamesData } = useGames();

  const { data, isLoading, isError, refetch, isFetching } =
    usePredictions(selectedGame);

  const games =
    gamesData?.data.games.filter((game) =>
      supportedGames.includes(game.slug),
    ) ?? [];

  const predictionData = data?.data;
  const recommendations = predictionData?.recommendations ?? [];
  const featuredRecommendation = recommendations[0];

  return (
    <div className="min-w-0 space-y-7 pb-8">
      {/* Page heading */}
      <section className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BrainCircuit size={16} className="text-[#123D68]" />
            <span className="text-xs font-bold tracking-[0.15em] text-[#123D68]">
              LOTTO DATA & ANALYTICS
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Predictions
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500">
            Explore statistically ranked number combinations generated from
            historical draw data.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            value={selectedGame}
            onChange={(event) => {
              setSelectedGame(event.target.value);
              setExpandedRanking(null);
            }}
            className="h-11 min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-[#123D68] sm:w-56"
          >
            {games.map((game) => (
              <option key={game.slug} value={game.slug}>
                {game.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#123D68] px-4 text-sm font-semibold text-white transition hover:bg-[#0B2F52] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} />
            Regenerate
          </button>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="flex items-start gap-3 rounded-lg bg-[#FFF9E9] px-4 py-3.5">
        <Info size={18} className="mt-0.5 shrink-0 text-[#98701B]" />

        <div>
          <p className="text-sm font-semibold text-slate-800">
            Statistical recommendations only
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            These rankings are based on historical patterns and a scoring model.
            Lottery draws are random. Scores are not winning probabilities and
            do not improve your odds.
          </p>
        </div>
      </section>

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white">
          <RefreshCw size={25} className="animate-spin text-[#123D68]" />
          <p className="mt-4 text-sm font-medium text-slate-600">
            Generating recommendations...
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Analyzing historical draw data
          </p>
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-5">
          <p className="text-sm font-semibold text-red-700">
            Unable to load predictions
          </p>
          <p className="mt-1 text-xs text-red-600">
            Please check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Prediction content */}
      {predictionData && !isLoading && (
        <>
          {/* Statistics */}
          <section className="grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            {[
              {
                label: "Historical Draws",
                value: predictionData.historicalDraws,
              },
              {
                label: "Candidates",
                value: predictionData.generatedCandidates,
              },
              {
                label: "Ranked",
                value: predictionData.recommendationCount,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center px-2 text-center"
              >
                <span className="text-base font-bold tabular-nums text-slate-900">
                  {stat.value.toLocaleString()}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </section>

          {/* Featured recommendation */}
          {featuredRecommendation && (
            <section className="overflow-hidden rounded-xl border border-[#D7B44F]/50 bg-white">
              <div className="flex items-center justify-between gap-3 bg-[#102B46] px-5 py-3.5">
                <div className="flex items-center gap-2 text-white">
                  <Trophy size={17} className="text-[#E7B943]" />
                  <span className="text-sm font-semibold">
                    Top Ranked Combination
                  </span>
                </div>

                <span className="rounded bg-[#E7B943] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#102B46]">
                  Rank #1
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Recommended numbers
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
                      {featuredRecommendation.combination.map((number) => (
                        <LotteryBall key={number} number={number} featured />
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Model Score
                    </p>

                    <p className="mt-1 text-3xl font-bold tabular-nums text-[#123D68]">
                      {featuredRecommendation.score.toFixed(2)}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Out of 100 points
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedRanking(expandedRanking === 1 ? null : 1)
                  }
                  className="mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#123D68]"
                >
                  View scoring breakdown
                  {expandedRanking === 1 ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>

                {expandedRanking === 1 && (
                  <ScoringBreakdown
                    breakdown={featuredRecommendation.breakdown}
                  />
                )}
              </div>
            </section>
          )}

          {/* Ranked combinations */}
          <section>
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  All Recommendations
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Explore all generated combinations and their model rankings.
                </p>
              </div>

              <span className="text-xs font-semibold text-slate-400">
                {recommendations.length} combinations
              </span>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              {recommendations.map((recommendation) => {
                if (recommendation.ranking === 1) return null;

                const isExpanded = expandedRanking === recommendation.ranking;

                const isTopFive = recommendation.ranking <= 5;

                return (
                  <article
                    key={recommendation.ranking}
                    className={`overflow-hidden rounded-xl border bg-white transition ${
                      isExpanded
                        ? "border-[#123D68] shadow-sm"
                        : isTopFive
                          ? "border-[#E7D7A8]"
                          : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedRanking(
                          isExpanded ? null : recommendation.ranking,
                        )
                      }
                      className="w-full p-4 text-left sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-xs font-bold ${
                              isTopFive
                                ? "bg-[#102B46] text-[#E7B943]"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            #{recommendation.ranking}
                          </span>

                          {isTopFive && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#98701B]">
                              Top 5
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold tabular-nums text-slate-700">
                            {recommendation.score.toFixed(2)}
                          </span>

                          {isExpanded ? (
                            <ChevronUp size={16} className="text-slate-400" />
                          ) : (
                            <ChevronDown size={16} className="text-slate-400" />
                          )}
                        </div>
                      </div>

                      <div className="my-5 flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3">
                        {recommendation.combination.map((number) => (
                          <LotteryBall
                            key={number}
                            number={number}
                            featured={isTopFive}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                          Model score
                        </span>

                        <div className="flex flex-1 items-center justify-end gap-3">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 sm:w-28">
                            <div
                              className="h-full rounded-full bg-[#123D68]"
                              style={{
                                width: `${Math.max(
                                  0,
                                  Math.min(recommendation.score, 100),
                                )}%`,
                              }}
                            />
                          </div>

                          <span className="text-xs font-bold tabular-nums text-[#123D68]">
                            {recommendation.score.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
                        <ScoringBreakdown
                          breakdown={recommendation.breakdown}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <div className="flex flex-col gap-1 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">
              Source: {predictionData.source}
            </p>
            <p className="text-xs text-slate-400">
              Generated:{" "}
              {new Date(predictionData.fetchedAt).toLocaleString("en-PH")}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function ScoringBreakdown({
  breakdown,
}: {
  breakdown: {
    frequency: number;
    recentFrequency: number;
    parity: number;
    range: number;
    sum: number;
  };
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
        Scoring Breakdown
      </h3>

      <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {breakdownLabels.map((item) => {
          const value = breakdown[item.key];

          return (
            <div key={item.key}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-600">
                  {item.label}
                </span>
                <span className="text-xs font-bold tabular-nums text-slate-800">
                  {value.toFixed(2)}
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#123D68]"
                  style={{
                    width: `${Math.max(0, Math.min(value, 20)) * 5}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-slate-400">
        Breakdown values represent the model's scoring components, not
        individual number probabilities.
      </p>
    </div>
  );
}
