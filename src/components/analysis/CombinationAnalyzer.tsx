import { useState } from "react";
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

import { useCombinationAnalysis } from "../../hooks/useCombinationAnalysis";

const supportedGames = [
  { slug: "6-58", name: "Ultra Lotto 6/58", min: 1, max: 58 },
  { slug: "6-55", name: "Grand Lotto 6/55", min: 1, max: 55 },
  { slug: "6-49", name: "Super Lotto 6/49", min: 1, max: 49 },
  { slug: "6-45", name: "Mega Lotto 6/45", min: 1, max: 45 },
  { slug: "6-42", name: "Lotto 6/42", min: 1, max: 42 },
];

const scoringCategories = [
  { key: "frequency", label: "Historical frequency", max: 25 },
  { key: "recentFrequency", label: "Recent frequency", max: 25 },
  { key: "parity", label: "Odd / even distribution", max: 15 },
  { key: "range", label: "Number range distribution", max: 15 },
  { key: "sum", label: "Combination sum", max: 20 },
] as const;

interface CombinationAnalyzerProps {
  selectedGame: string;
}

export default function CombinationAnalyzer({
  selectedGame,
}: CombinationAnalyzerProps) {
  const [numbers, setNumbers] = useState<string[]>(Array(6).fill(""));
  const [validationError, setValidationError] = useState("");

  const analysisMutation = useCombinationAnalysis();

  const game = supportedGames.find((item) => item.slug === selectedGame);

  const result = analysisMutation.data?.data.result;
  const analysis = result?.analysis;

  function updateNumber(index: number, value: string) {
    const cleanedValue = value.replace(/\D/g, "");

    setNumbers((current) =>
      current.map((number, i) => (i === index ? cleanedValue : number)),
    );

    setValidationError("");
    analysisMutation.reset();
  }

  function handleReset() {
    setNumbers(Array(6).fill(""));
    setValidationError("");
    analysisMutation.reset();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!game) {
      setValidationError("Unsupported lotto game.");
      return;
    }

    if (numbers.some((number) => number.trim() === "")) {
      setValidationError("Please enter all six numbers.");
      return;
    }

    const combination = numbers.map(Number);

    if (combination.some((number) => !Number.isInteger(number))) {
      setValidationError("Please enter valid whole numbers.");
      return;
    }

    if (new Set(combination).size !== 6) {
      setValidationError("Duplicate numbers are not allowed.");
      return;
    }

    if (combination.some((number) => number < game.min || number > game.max)) {
      setValidationError(
        `Numbers must be between ${game.min} and ${game.max} for ${game.name}.`,
      );
      return;
    }

    setValidationError("");

    analysisMutation.mutate({
      game: selectedGame,
      combination,
    });
  }

  if (!game) {
    return null;
  }

  return (
    <section className="space-y-6">
      {/* Analyzer Form */}
      <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#173653]">
            Enter Your Numbers
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {game.name} · Choose 6 numbers ({game.min}–{game.max})
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {numbers.map((number, index) => (
              <input
                key={index}
                id={`analysis-number-${index}`}
                type="number"
                inputMode="numeric"
                min={game.min}
                max={game.max}
                value={number}
                onChange={(event) => updateNumber(index, event.target.value)}
                placeholder="00"
                aria-label={`Number ${index + 1}`}
                className="h-14 w-full rounded-lg border border-slate-200 bg-slate-50 text-center text-xl font-bold tabular-nums text-[#173653] outline-none transition hover:border-slate-300 focus:border-[#173653] focus:bg-white focus:ring-2 focus:ring-[#173653]/10"
              />
            ))}
          </div>

          {validationError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <AlertCircle size={16} />
              {validationError}
            </div>
          )}

          {analysisMutation.isError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <AlertCircle size={16} />
              {analysisMutation.error.message ||
                "Unable to analyze your combination."}
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:items-center">
            <button
              type="submit"
              disabled={analysisMutation.isPending}
              className="flex h-12 min-w-0 w-full items-center justify-center gap-2 rounded-lg bg-[#173653] px-3 text-sm font-semibold text-white transition hover:bg-[#234B70] disabled:cursor-not-allowed disabled:opacity-60 sm:w-40"
            >
              {analysisMutation.isPending ? (
                <>
                  <LoaderCircle size={17} className="shrink-0 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <BarChart3 size={17} className="shrink-0" />
                  Analyze
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex h-12 min-w-0 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-40"
            >
              <RotateCcw size={15} className="shrink-0" />
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Analysis results */}
      {result && analysis && analysisMutation.data && (
        <div className="space-y-5">
          {/* Overall Score */}
          <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#173653]">
                  Analysis Results
                </h3>

                <span className="rounded-full bg-[#EDF3F8] px-3 py-1.5 text-xs font-semibold text-[#24577F]">
                  Historical Analysis
                </span>
              </div>

              <p className="mt-1 text-sm text-[#718398]">
                {game.name} · {analysisMutation.data.data.historicalDraws}{" "}
                historical draws analyzed
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
              {/* Score */}
              <div className="flex flex-col justify-center rounded-xl bg-[#EDF3F8] p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#718398]">
                  Historical Alignment Score
                </span>

                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-5xl font-bold tabular-nums text-[#173653]">
                    {result.score.toFixed(2)}
                  </span>
                  <span className="text-sm font-medium text-[#718398]">
                    / 100
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-[#24577F] transition-all"
                    style={{
                      width: `${Math.min(100, Math.max(0, result.score))}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-xs text-[#718398]">
                  Model points, not winning probability
                </p>
              </div>

              {/* Assessment */}
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8292A3]">
                  Statistical Assessment
                </p>

                <h4 className="mt-2 text-xl font-bold text-[#173653]">
                  {result.rating}
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {result.combination.map((number) => (
                    <span
                      key={number}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B34C] bg-[#FDF8E8] text-sm font-bold tabular-nums text-[#173653]"
                    >
                      {number}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#718398]">
                  Your submitted combination
                </p>
              </div>
            </div>

            {/* Score explanation */}
            <div className="mt-5 rounded-lg border border-[#DCE5ED] bg-[#F8FAFC] p-4">
              <div className="flex items-center gap-2">
                <Activity size={17} className="text-[#24577F]" />
                <h4 className="text-sm font-bold text-[#173653]">
                  What does this score mean?
                </h4>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#526B82]">
                Your combination received {result.score.toFixed(2)} points based
                on historical frequency, recent frequency, odd/even
                distribution, number ranges, and combination sum.
              </p>

              <p className="mt-3 text-sm font-semibold text-red-700">
                This is NOT a {result.score.toFixed(2)}% chance of winning.
              </p>

              <p className="mt-1 text-xs leading-5 text-[#718398]">
                The score measures historical statistical alignment only. Every
                valid combination has the same probability of winning in a fair
                lottery.
              </p>
            </div>
          </div>

          {/* Score breakdown */}
          <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm sm:p-6">
            <h3 className="mb-5 text-base font-bold text-[#173653]">
              Scoring Breakdown
            </h3>

            <div className="space-y-5">
              {scoringCategories.map((category) => {
                const value = result.breakdown[category.key];
                const percentage = (value / category.max) * 100;

                return (
                  <div key={category.key}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-[#526B82]">
                        {category.label}
                      </span>

                      <span className="text-sm font-bold tabular-nums text-[#173653]">
                        {value.toFixed(2)} / {category.max}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#EDF2F6]">
                      <div
                        className="h-full rounded-full bg-[#24577F] transition-all"
                        style={{
                          width: `${Math.min(100, Math.max(0, percentage))}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Frequency analysis */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm">
              <h3 className="mb-1 text-base font-bold text-[#173653]">
                Historical Frequency
              </h3>

              <p className="mb-4 text-xs text-[#718398]">
                Number appearances across{" "}
                {analysis.historicalFrequency.totalDraws} draws
              </p>

              <div className="space-y-3">
                {analysis.historicalFrequency.numbers.map((item) => (
                  <div
                    key={item.number}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF8E8] text-xs font-bold text-[#173653]">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="h-2 overflow-hidden rounded-full bg-[#EDF2F6]">
                        <div
                          className="h-full rounded-full bg-[#24577F]"
                          style={{
                            width: `${Math.min(100, Math.max(0, item.appearanceRate))}%`,
                          }}
                        />
                      </div>
                    </div>

                    <span className="w-24 text-right text-xs tabular-nums text-[#526B82]">
                      {item.appearances} times ·{" "}
                      {item.appearanceRate.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm">
              <h3 className="mb-1 text-base font-bold text-[#173653]">
                Recent Frequency
              </h3>

              <p className="mb-4 text-xs text-[#718398]">
                Appearances in the latest{" "}
                {analysis.recentFrequency.recentDrawCount} draws
              </p>

              <div className="space-y-3">
                {analysis.recentFrequency.numbers.map((item) => (
                  <div
                    key={item.number}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF8E8] text-xs font-bold text-[#173653]">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="h-2 overflow-hidden rounded-full bg-[#EDF2F6]">
                        <div
                          className="h-full rounded-full bg-[#24577F]"
                          style={{
                            width: `${Math.min(100, Math.max(0, item.appearanceRate))}%`,
                          }}
                        />
                      </div>
                    </div>

                    <span className="w-24 text-right text-xs tabular-nums text-[#526B82]">
                      {item.appearances} times ·{" "}
                      {item.appearanceRate.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Combination metrics */}
          <div className="rounded-xl border border-[#DCE5ED] bg-white p-5 shadow-sm sm:p-6">
            <h3 className="mb-4 text-base font-bold text-[#173653]">
              Combination Metrics
            </h3>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-[#F5F8FA] p-4">
                <p className="text-xs font-medium text-[#718398]">Odd / Even</p>

                <p className="mt-2 text-lg font-bold text-[#173653]">
                  {analysis.parity.odd} Odd · {analysis.parity.even} Even
                </p>

                <p className="mt-1 text-xs text-[#718398]">
                  {analysis.parity.description}
                </p>
              </div>

              <div className="rounded-lg bg-[#F5F8FA] p-4">
                <p className="text-xs font-medium text-[#718398]">
                  Number Distribution
                </p>

                <p className="mt-2 text-lg font-bold text-[#173653]">
                  {analysis.range.distribution.low} ·{" "}
                  {analysis.range.distribution.middle} ·{" "}
                  {analysis.range.distribution.high}
                </p>

                <p className="mt-1 text-xs text-[#718398]">
                  Low · Middle · High
                </p>
              </div>

              <div className="rounded-lg bg-[#F5F8FA] p-4">
                <p className="text-xs font-medium text-[#718398]">
                  Combination Sum
                </p>

                <p className="mt-2 text-lg font-bold text-[#173653]">
                  {analysis.sum.combinationSum}
                </p>

                <p className="mt-1 text-xs text-[#718398]">
                  Historical average:{" "}
                  {analysis.sum.historicalAverage.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-[#526B82]">
              <p>{analysis.range.description}</p>
              <p>{analysis.sum.description}</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-lg border border-[#E6DDBD] bg-[#FDF9EC] p-4">
            <p className="text-xs leading-relaxed text-[#76663C]">
              <strong>Important:</strong> {result.disclaimer} All valid
              combinations in a fair lottery have equal odds of winning.
              Historical statistical alignment does not increase your
              probability of winning.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
