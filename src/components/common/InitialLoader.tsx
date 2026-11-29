
import { useEffect, useState } from "react";

const finalNumbers = [8, 14, 23, 31, 42, 56];

// Illustrative loading scores, not actual prediction probabilities.
const floatingScores = [8.6, 9.2, 7.8, 8.9, 9.4, 8.3];

export default function InitialLoader() {
  const [visible, setVisible] = useState(true);
  const [numbers, setNumbers] = useState<number[]>([
    12, 27, 35, 41, 49, 53,
  ]);
  const [settledCount, setSettledCount] = useState(0);

  useEffect(() => {
    const settled = new Set<number>();

    const shuffle = setInterval(() => {
      setNumbers((current) =>
        current.map((number, index) => {
          if (settled.has(index)) return number;
          return Math.floor(Math.random() * 58) + 1;
        }),
      );
    }, 80);

    const timers = finalNumbers.map((number, index) =>
      setTimeout(() => {
        settled.add(index);

        setNumbers((current) =>
          current.map((value, i) => (i === index ? number : value)),
        );

        setSettledCount(settled.size);
      }, 1000 + index * 450),
    );

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 5300);

    return () => {
      clearInterval(shuffle);
      timers.forEach(clearTimeout);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const complete = settledCount === 6;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center overflow-y-auto bg-[#123D68] px-4 py-8 sm:px-6">
      <div className="w-full max-w-md text-center md:max-w-2xl lg:max-w-3xl">

        {/* Brand */}
        <div className="flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-lg shadow-black/20 md:h-32 md:w-32 lg:h-36 lg:w-36">
            <img
              src="/logo.png"
              alt="LottoScope PH logo"
              className="h-full w-full object-contain mix-blend-screen"
            />
          </div>

          <p className="mt-4 text-sm font-extrabold tracking-[0.24em] text-white md:mt-5 md:text-lg">
            LOTTO<span className="text-[#D9B34C]">SCOPE</span> PH
          </p>

          <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-blue-200/70 md:text-xs lg:text-sm">
            LOTTO DATA & ANALYTICS
          </p>
        </div>

        {/* Status */}
        <div className="mt-10 flex items-center justify-center gap-2 md:mt-14 md:gap-3">
          <span className="relative flex h-2 w-2 md:h-3 md:w-3">
            {!complete && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9B34C] opacity-75" />
            )}
            <span className="relative h-2 w-2 rounded-full bg-[#D9B34C] md:h-3 md:w-3" />
          </span>

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-100 md:text-sm lg:text-base">
            {complete ? "Combination Generated" : "Generating Numbers"}
          </p>
        </div>

        {/* Number Balls and Score Badges */}
        <div className="mt-8 grid grid-cols-6 gap-2 md:mt-12 md:gap-5 lg:gap-7">
          {numbers.map((number, index) => {
            const isSettled = index < settledCount;

            return (
              <div
                key={index}
                className="relative flex min-w-0 justify-center"
              >
                <div
                  className={`flex aspect-square w-full items-center justify-center rounded-full border text-sm font-bold tabular-nums transition-all duration-300 md:text-2xl lg:text-3xl ${
                    isSettled
                      ? "border-[#D9B34C] bg-[#FDF8E8] text-[#123D68]"
                      : "border-white/30 bg-white/10 text-white"
                  }`}
                >
                  {String(number).padStart(2, "0")}
                </div>

                {isSettled && (
                  <span className="absolute -right-1 -top-2 z-10 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#123D68] bg-[#D9B34C] px-1 text-[9px] font-extrabold leading-none text-[#123D68] shadow-sm md:-right-2 md:-top-3 md:h-8 md:min-w-8 md:px-2 md:text-xs">
                    {floatingScores[index].toFixed(1)}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Loading Message */}
        <p className="mt-10 text-sm font-medium text-blue-100 md:mt-14 md:text-lg lg:text-xl">
          {complete
            ? "Preparing your analytics experience..."
            : `Generating number ${Math.min(settledCount + 1, 6)} of 6...`}
        </p>

        {/* Progress */}
        <div className="mx-auto mt-5 h-1 w-56 max-w-full overflow-hidden rounded-full bg-white/20 md:mt-7 md:h-1.5 md:w-96 lg:w-md">
          <div
            className="h-full rounded-full bg-[#D9B34C] transition-all duration-300"
            style={{ width: `${(settledCount / 6) * 100}%` }}
          />
        </div>

        <p className="mt-3 text-[10px] tracking-wider text-blue-200/60 md:mt-4 md:text-xs lg:text-sm">
          HISTORICAL DATA ANALYSIS
        </p>

        <p className="mt-2 text-[9px] text-blue-200/40 md:text-[11px] lg:text-xs">
          Illustrative loading animation — not actual prediction scores.
        </p>
      </div>
    </div>
  );
}
