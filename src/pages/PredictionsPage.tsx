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
import type {
  PredictionAnalysis,
  PredictionBreakdown,
  PredictionRecommendation,
} from "../services/predictions.service";

const supportedGames = ["6-58", "6-55", "6-49", "6-45", "6-42"];

const breakdownLabels = [
  { key: "frequency", label: "Historical Frequency", weight: 25 },
  { key: "recentFrequency", label: "Recent Frequency", weight: 25 },
  { key: "parity", label: "Odd / Even Balance", weight: 15 },
  { key: "range", label: "Number Range", weight: 15 },
  { key: "sum", label: "Combination Sum", weight: 20 },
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

function FrequencyAnalysis({
  title,
  totalDraws,
  numbers,
}: {
  title: string;
  totalDraws: number;
  numbers: PredictionAnalysis["historicalFrequency"]["numbers"];
}) {
  return (
    <div className="min-w-0">
      <div className="mb-3 rounded-sm border border-[#123D68] bg-[#123D68] px-4 py-3">
        <h4 className="text-sm font-bold text-white">{title}</h4>
        <p className="mt-1 text-xs text-[#bbbec0]">
          Number appearances across {totalDraws} draws
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {numbers.map((item) => (
          <div
            key={item.number}
            className="min-w-0 rounded-lg border border-slate-200 bg-white p-3"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Selected number
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9B34C] bg-[#E7B943] text-sm font-bold text-[#123D68]">
                {item.number}
              </span>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2">
              <p className="text-[10px] text-slate-400">Times appeared</p>
              <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-800">
                {item.appearances}
                <span className="ml-1 text-xs font-normal text-slate-400">
                  times
                </span>
              </p>
            </div>

            <div className="mt-2">
              <p className="text-[10px] text-slate-400">Draw rate</p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-700">
                {item.appearanceRate.toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecommendationAnalysis({
  analysis,
}: {
  analysis: PredictionAnalysis;
}) {
  return (
    <div className="mt-5 space-y-6 border-t border-slate-200 pt-5">
      <div>
        <h3 className="text-sm font-bold text-slate-900">Why these numbers?</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          These details show how the selected combination compares with
          historical results. They explain the ranking, not its chance of
          winning.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FrequencyAnalysis
          title="Historical Frequency"
          totalDraws={analysis.historicalFrequency.totalDraws}
          numbers={analysis.historicalFrequency.numbers}
        />

        <FrequencyAnalysis
          title="Recent Frequency"
          totalDraws={analysis.recentFrequency.recentDrawCount}
          numbers={analysis.recentFrequency.numbers}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">
            Odd / Even Balance
          </p>
          <p className="mt-2 text-lg font-bold text-slate-900">
            {analysis.parity.odd} Odd
            <span className="mx-2 text-slate-300">/</span>
            {analysis.parity.even} Even
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {analysis.parity.description}
          </p>
        </div>

        <div className="border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">
            Combination Sum
          </p>
          <p className="mt-2 text-lg font-bold tabular-nums text-slate-900">
            {analysis.sum.combinationSum}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Historical average: {analysis.sum.historicalAverage.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Difference: {analysis.sum.differenceFromAverage > 0 ? "+" : ""}
            {analysis.sum.differenceFromAverage.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="border border-slate-200 bg-white p-4">
        <h4 className="text-sm font-semibold text-slate-800">
          Number Range Distribution
        </h4>
        <p className="mt-1 text-xs text-slate-500">
          The available number range is divided into three sections.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {(
            [
              [
                "Low",
                analysis.range.boundaries.low,
                analysis.range.distribution.low,
              ],
              [
                "Middle",
                analysis.range.boundaries.middle,
                analysis.range.distribution.middle,
              ],
              [
                "High",
                analysis.range.boundaries.high,
                analysis.range.distribution.high,
              ],
            ] as const
          ).map(([label, boundary, count]) => (
            <div key={label} className="bg-slate-50 px-2 py-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <p className="mt-1 text-lg font-bold text-[#123D68]">{count}</p>
              <p className="mt-1 text-[10px] tabular-nums text-slate-500">
                {boundary.min}–{boundary.max}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {analysis.range.description}
        </p>
      </div>
    </div>
  );
}

function ScoringBreakdown({ breakdown }: { breakdown: PredictionBreakdown }) {
  const total = Object.values(breakdown).reduce((sum, value) => sum + value, 0);

  return (
    <div className="mt-5 border-t border-slate-100 pt-5">
      <h3 className="text-sm font-bold text-slate-900">Scoring Breakdown</h3>

      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        Each factor contributes points to the overall ranking score.
      </p>

      <div className="mt-5 space-y-4">
        {breakdownLabels.map((item) => {
          const value = breakdown[item.key];

          return (
            <div key={item.key}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-slate-700">
                    {item.label}
                  </span>
                  <span className="ml-2 text-[10px] text-slate-400">
                    Max {item.weight} pts
                  </span>
                </div>

                <span className="text-xs font-bold tabular-nums text-slate-800">
                  {value.toFixed(2)} / {item.weight}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#123D68]"
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min((value / item.weight) * 100, 100),
                    )}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-600">
          Total score
        </span>
        <span className="text-sm font-bold tabular-nums text-[#123D68]">
          {total.toFixed(2)} / 100
        </span>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
        Points are weighted contributions from historical frequency, recent
        frequency, parity, number range, and combination sum. They are not
        probabilities or predictions of lottery outcomes.
      </p>
    </div>
  );
}

function RecommendationDetails({
  recommendation,
}: {
  recommendation: PredictionRecommendation;
}) {
  return (
    <>
      <ScoringBreakdown breakdown={recommendation.breakdown} />
      <RecommendationAnalysis analysis={recommendation.analysis} />
    </>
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
      <section className="flex flex-col gap-5 border-b border-slate-200 pb-6">
  {/* Page Heading */}
  <div className="w-full rounded-sm bg-[#123D68] p-6 sm:p-8">
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9B34C]">
      LottoScope Archive
    </p>

    <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
      Predictions
    </h1>

    <p className="mt-2 text-sm text-blue-100/80">
      Explore statistically ranked number combinations generated from
      historical draw data.
    </p>
  </div>

  {/* Game Selection */}
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Select Lotto Game
      </h2>

      <span className="text-xs text-slate-400">
        {games.length} games
      </span>
    </div>

    {/* Game Tabs */}
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex w-max flex-nowrap gap-2">
        {games.map((game) => {
          const isActive = selectedGame === game.slug;

          return (
            <button
              key={game.slug}
              type="button"
              onClick={() => {
                setSelectedGame(game.slug);
                setExpandedRanking(null);
              }}
              aria-pressed={isActive}
              className={`shrink-0 rounded-lg border px-5 py-3 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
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

    {/* Regenerate */}
    <button
      type="button"
      onClick={() => refetch()}
      disabled={isFetching}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#123D68] px-4 text-sm font-semibold text-white transition hover:bg-[#0B2F52] disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
    >
      <RefreshCw
        size={15}
        className={isFetching ? "animate-spin" : ""}
      />
      Regenerate
    </button>
  </div>
</section>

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

      {predictionData && !isLoading && (
        <>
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
                  {expandedRanking === 1
                    ? "Hide recommendation analysis"
                    : "Why was this combination selected?"}
                  {expandedRanking === 1 ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>

                {expandedRanking === 1 && (
                  <RecommendationDetails
                    recommendation={featuredRecommendation}
                  />
                )}
              </div>
            </section>
          )}

          <section>
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  All Recommendations
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Explore ranked combinations and the factors behind their
                  scores.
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
                        <RecommendationDetails
                          recommendation={recommendation}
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
              {/* Source: {predictionData.source} */}
              Source: PCSO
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
