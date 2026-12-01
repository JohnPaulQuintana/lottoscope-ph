import { useEffect, useState } from "react";
import BrandLogo from "../BrandLogo";

function generateFinalNumbers(): number[] {
  const numbers = new Set<number>();

  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 58) + 1);
  }

  return Array.from(numbers).sort((a, b) => a - b);
}

function generateRandomScores(): number[] {
  return Array.from({ length: 6 }, () =>
    Number((Math.random() * 2 + 8).toFixed(1)),
  );
}

export default function InitialLoader() {
  const [visible, setVisible] = useState(true);
  const [finalNumbers] = useState(generateFinalNumbers);
  const [floatingScores] = useState(generateRandomScores);
  const [numbers, setNumbers] = useState<number[]>([12, 27, 35, 41, 49, 53]);
  const [settledCount, setSettledCount] = useState(0);

  useEffect(() => {
    const settled = new Set<number>();

    const shuffle = window.setInterval(() => {
      setNumbers((current) =>
        current.map((number, index) => {
          if (settled.has(index)) return number;
          return Math.floor(Math.random() * 58) + 1;
        }),
      );
    }, 80);

    const timers = finalNumbers.map((number, index) =>
      window.setTimeout(
        () => {
          settled.add(index);

          setNumbers((current) =>
            current.map((value, i) => (i === index ? number : value)),
          );

          setSettledCount(settled.size);
        },
        1000 + index * 450,
      ),
    );

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 5300);

    return () => {
      window.clearInterval(shuffle);
      timers.forEach(window.clearTimeout);
      window.clearTimeout(hideTimer);
    };
  }, [finalNumbers]);

  if (!visible) return null;

  const complete = settledCount === 6;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center overflow-y-auto bg-[#F8F8F6] px-4 py-8 sm:px-6">
      <div className="w-full max-w-lg text-center">
        {/* Brand */}
        <div className="flex justify-center">
          <BrandLogo size={76} showTagline />
        </div>

        {/* Loading Status */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <span className="relative flex h-2 w-2">
            {!complete && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C95750] opacity-50" />
            )}
            <span className="relative h-2 w-2 rounded-full bg-[#C95750]" />
          </span>

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123D68]">
            {complete ? "Combination Generated" : "Generating Numbers"}
          </p>
        </div>

        {/* Number Balls and Floating Scores */}
        <div className="mt-12 grid grid-cols-6 gap-2 sm:gap-5">
          {numbers.map((number, index) => {
            const isSettled = index < settledCount;

            return (
              <div key={index} className="relative flex min-w-0 justify-center">
                <div
                  className={`flex aspect-square w-full items-center justify-center rounded-full border text-sm font-bold tabular-nums shadow-sm transition-all duration-300 sm:text-xl md:text-2xl ${
                    isSettled
                      ? "border-[#D9B34C] bg-[#FFF9E8] text-[#123D68]"
                      : "border-slate-200 bg-white text-[#123D68]"
                  }`}
                >
                  {String(number).padStart(2, "0")}
                </div>

                {isSettled && (
                  <span className="absolute -right-1 -top-2 z-10 flex h-6 min-w-6 items-center justify-center rounded-full border border-white bg-[#D9B34C] px-1 text-[9px] font-extrabold leading-none text-[#123D68] shadow-md sm:-right-2 sm:-top-3 sm:h-7 sm:min-w-7 sm:text-[10px]">
                    {floatingScores[index].toFixed(1)}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Loading Message */}
        <p className="mt-12 text-sm font-semibold text-[#173653] sm:text-base">
          {complete
            ? "Preparing your analytics experience..."
            : `Generating number ${Math.min(settledCount + 1, 6)} of 6...`}
        </p>

        {/* Progress */}
        <div className="mx-auto mt-5 h-1.5 w-56 max-w-full overflow-hidden rounded-full bg-slate-200 sm:w-80">
          <div
            className="h-full rounded-full bg-[#D9B34C] transition-all duration-300"
            style={{ width: `${(settledCount / 6) * 100}%` }}
          />
        </div>

        <p className="mt-4 text-[10px] font-semibold tracking-[0.16em] text-slate-400">
          HISTORICAL DATA ANALYSIS
        </p>

        <p className="mt-2 text-[10px] text-slate-400">
          Illustrative loading animation — not actual prediction scores.
        </p>
      </div>
    </div>
  );
}
