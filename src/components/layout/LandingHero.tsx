import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChartNoAxesCombined,
  History,
  ListOrdered,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

interface VisitorStatsResponse {
  success: boolean;
  data: {
    totalUniqueVisitors: number;
    devices: {
      desktop: number;
      mobile: number;
      tablet: number;
    };
  };
}

interface FloatingNumber {
  number: number;
  score: number;
}

const lottoGames = [
  { label: "6/58", max: 58 },
  { label: "6/55", max: 55 },
  { label: "6/49", max: 49 },
  { label: "6/45", max: 45 },
  { label: "6/42", max: 42 },
];

function generateRandomNumbers(max: number): FloatingNumber[] {
  const numbers = new Set<number>();

  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * max) + 1);
  }

  return Array.from(numbers)
    .sort((a, b) => a - b)
    .map((number) => ({
      number,
      score: Number((Math.random() * 2 + 8).toFixed(1)),
    }));
}

export default function LandingHero() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  const [selectedGame, setSelectedGame] = useState(lottoGames[0]);

  const [floatingNumbers, setFloatingNumbers] = useState<FloatingNumber[]>(() =>
    generateRandomNumbers(58),
  );

  const [settledCount, setSettledCount] = useState(0);

  const [displayNumbers, setDisplayNumbers] = useState<number[]>([
    12, 27, 35, 41, 49, 53,
  ]);

  useEffect(() => {
    let active = true;

    async function fetchVisitorStats() {
      try {
        const response = await fetch(`${API_BASE_URL}/visitors/stats`);

        if (!response.ok) return;

        const result: VisitorStatsResponse = await response.json();

        if (active && result.success) {
          setVisitorCount(result.data.totalUniqueVisitors);
        }
      } catch (error) {
        console.error("Unable to load visitor statistics.", error);
      }
    }

    void fetchVisitorStats();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let shuffle: number | undefined;
    let timers: number[] = [];
    let restartTimer: number | undefined;

    function startAnimation() {
      const settled = new Set<number>();

      const nextGame =
        lottoGames[Math.floor(Math.random() * lottoGames.length)];

      const nextNumbers = generateRandomNumbers(nextGame.max);

      setSelectedGame(nextGame);
      setFloatingNumbers(nextNumbers);
      setSettledCount(0);

      setDisplayNumbers(
        Array.from(
          { length: 6 },
          () => Math.floor(Math.random() * nextGame.max) + 1,
        ),
      );

      shuffle = window.setInterval(() => {
        setDisplayNumbers((current) =>
          current.map((number, index) => {
            if (settled.has(index)) return number;

            return Math.floor(Math.random() * nextGame.max) + 1;
          }),
        );
      }, 80);

      timers = nextNumbers.map((item, index) =>
        window.setTimeout(
          () => {
            settled.add(index);

            setDisplayNumbers((current) =>
              current.map((value, i) => (i === index ? item.number : value)),
            );

            setSettledCount(settled.size);
          },
          1000 + index * 450,
        ),
      );

      restartTimer = window.setTimeout(() => {
        if (shuffle !== undefined) {
          window.clearInterval(shuffle);
        }

        startAnimation();
      }, 5300);
    }

    startAnimation();

    return () => {
      if (shuffle !== undefined) {
        window.clearInterval(shuffle);
      }

      timers.forEach((timer) => window.clearTimeout(timer));

      if (restartTimer !== undefined) {
        window.clearTimeout(restartTimer);
      }
    };
  }, []);

  return (
    <section className="overflow-hidden bg-[#F8F8F6]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 border-l-[3px] border-[#C95750] pl-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#123D68]">
              Philippine Lotto Results & Analytics
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#173653] sm:text-5xl lg:text-[58px]">
            Understand the numbers.
            <span className="block">Explore every draw.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
            Explore historical Philippine lotto results, analyze number
            frequencies, and examine algorithmically ranked combinations through
            one data-driven platform.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="/app"
              className="inline-flex min-h-14.5 items-center justify-center gap-3 rounded-md bg-[#123D68] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#0D2F52]"
            >
              Explore BilangLab
              <ArrowRight size={18} />
            </a>

            <div
              className="relative flex min-h-14.5 items-center justify-center gap-3 overflow-hidden rounded-md border border-[#D8B85B] bg-[#173653] px-5"
              aria-live="polite"
            >
              <div className="flex items-center gap-1">
                {(() => {
                  const count = visitorCount ?? 0;
                  const digits = Math.max(2, count.toString().length);

                  return count
                    .toString()
                    .padStart(digits, "0")
                    .split("")
                    .map((digit, index) => (
                      <span
                        key={index}
                        className="flex h-8 w-7 items-center justify-center rounded-sm border border-white/20 bg-white/10 font-mono text-lg font-bold tabular-nums text-[#F5D778] shadow-inner"
                      >
                        {visitorCount === null ? "–" : digit}
                      </span>
                    ));
                })()}
              </div>

              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  Community
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5D778]">
                  Reach
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="relative z-10 rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  BilangLab PH
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#173653]">
                  Explore the Platform
                </h2>
              </div>

              <ChartNoAxesCombined className="text-[#123D68]" size={25} />
            </div>

            <div className="py-7">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#173653]">
                  Number Combinations
                </p>

                <div className="flex items-center gap-2">
                  <span className="rounded-sm bg-[#123D68] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">
                    {selectedGame.label}
                  </span>

                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Sample
                  </span>
                </div>
              </div>

              {/* Number Balls and Floating Scores */}
              <div className="mx-auto grid max-w-77.5 grid-cols-6 gap-2 sm:gap-3">
                {displayNumbers.map((number, index) => {
                  const isSettled = index < settledCount;
                  const item = floatingNumbers[index];

                  return (
                    <div
                      key={index}
                      className="relative flex min-w-0 justify-center"
                    >
                      <div
                        className={`flex aspect-square w-full items-center justify-center rounded-full border text-xs font-bold tabular-nums shadow-sm transition-all duration-300 sm:text-sm ${
                          isSettled
                            ? "border-[#D9B34C] bg-[#FFF9E8] text-[#123D68]"
                            : "border-slate-200 bg-white text-[#123D68]"
                        }`}
                      >
                        {String(number).padStart(2, "0")}
                      </div>

                      {isSettled && (
                        <span className="absolute -right-1 -top-3 z-10 flex h-5 min-w-5 items-center justify-center rounded-full border border-white bg-[#D9B34C] px-1 text-[8px] font-extrabold leading-none text-[#123D68] shadow-sm sm:h-6 sm:min-w-6 sm:text-[9px]">
                          {item.score.toFixed(1)}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-center text-[10px] text-slate-400">
                Illustrative random numbers and scores · Not predictions
              </p>
            </div>

            <div className="space-y-6 border-t border-slate-200 pt-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-50 text-[#123D68]">
                  <History size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#173653]">
                    Historical Draw Results
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Browse previous results across nine Philippine lotto games.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-50 text-amber-700">
                  <ChartNoAxesCombined size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#173653]">
                    Number Analytics
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Examine historical number frequencies and distributions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-red-50 text-[#C95750]">
                  <ListOrdered size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#173653]">
                    Ranked Combinations
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Generate and rank number combinations using historical data
                    and scoring criteria.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <p className="text-xs leading-6 text-slate-500">
                Statistical analysis does not predict winning numbers or
                increase the probability of winning. All lottery outcomes remain
                random.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-3 -right-3 z-0 h-full w-full border border-[#E7B943]" />
        </div>
      </div>
    </section>
  );
}
