import { Clock3, Trophy, Users } from "lucide-react";
import { useResults } from "../../hooks/useResults";

interface LatestDrawsSectionProps {
  game: string;
}

const currencyFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-PH");

const ballStyles = [
  "border-[#E7B943] bg-[#FFF8E5] text-[#8A6510]",
  "border-[#123D68] bg-[#EAF1F8] text-[#123D68]",
  "border-[#C95750] bg-[#FCEDEC] text-[#A43D37]",
  "border-[#D6A52D] bg-[#FDF2D0] text-[#805D0A]",
  "border-[#345D83] bg-[#EAF1F8] text-[#173653]",
  "border-[#C95750] bg-[#FCEDEC] text-[#A43D37]",
];

function formatDrawDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatDrawTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function getDrawLabel(index: number) {
  if (index === 0) return "Latest";
  if (index === 1) return "Yesterday";

  return "Previous";
}

export default function LatestDrawsSection({ game }: LatestDrawsSectionProps) {
  const { data, isLoading, isError, error, refetch } = useResults(game, {
    page: 1,
    limit: 5,
  });

  const draws = data?.data.draws ?? [];
  const gameName = data?.data.game.name ?? "Selected Lotto Game";
  const gameType = data?.data.game.type ?? "combination";

  const isDigitGame = gameType === "digit";

  const totalWinners = draws.reduce(
    (total, draw) => total + (draw.winners ?? 0),
    0,
  );

  return (
    <section className="mt-8">
      {/* Blue Banner */}
      <div className="overflow-hidden border border-[#173653] bg-[#102B46] text-white">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E7B943]">
              LottoScope Archive
            </p>

            <h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
              Latest Draws
            </h2>

            <p className="mt-1 text-xs text-slate-400">{gameName} results</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 border border-white/10 bg-white/5 px-4 py-3">
              <Trophy size={19} className="text-[#E7B943]" />

              <div>
                <p className="text-lg font-extrabold leading-none tabular-nums">
                  {data?.data.summary.totalDraws ?? "--"}
                </p>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  Recorded draws
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border border-white/10 bg-white/5 px-4 py-3">
              <Users size={19} className="text-[#E7B943]" />

              <div>
                <p className="text-lg font-extrabold leading-none tabular-nums">
                  {data ? numberFormatter.format(totalWinners) : "--"}
                </p>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  Total winners
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 bg-[#0B2239] px-5 py-2.5 sm:px-7">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E7B943]" />

          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Draw Results
          </span>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="mt-4 space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse border border-slate-200 bg-white"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="mt-4 border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-[#C95750]">
            Unable to load draw results.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {error instanceof Error
              ? error.message
              : "An unexpected error occurred."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 text-sm font-bold text-[#123D68]"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !isError && draws.length === 0 && (
        <div className="mt-4 border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No draw records found.
        </div>
      )}

      {/* Draw Results */}
      {!isLoading && !isError && draws.length > 0 && (
        <div className="mt-4 space-y-3">
          {draws.map((draw, index) => (
            <article
              key={`${draw.game}-${draw.date}-${draw.time}`}
              className="border border-slate-200 bg-white"
            >
              {/* Date and Label */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[#FAFAF8] px-4 py-3 sm:px-5">
                <div>
                  <p className="text-sm font-bold text-[#173653]">
                    {formatDrawDate(draw.date)}
                  </p>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock3 size={12} />
                    {formatDrawTime(draw.time)}
                  </p>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-[#B18A2D]">
                  {getDrawLabel(index)}
                </span>
              </div>

              {/* Draw Numbers */}
              <div className="px-4 py-5 sm:px-5">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {draw.numbers.map((number, numberIndex) => (
                    <div
                      key={`${draw.date}-${number}-${numberIndex}`}
                      className={
                        isDigitGame
                          ? "flex h-11 w-10 shrink-0 items-center justify-center border border-[#123D68] bg-[#EAF1F8] text-base font-black text-[#123D68] sm:h-12 sm:w-11 sm:text-lg"
                          : `flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-sm font-black shadow-[0_2px_0_rgba(0,0,0,0.08)] sm:h-12 sm:w-12 sm:text-base ${
                              ballStyles[numberIndex % ballStyles.length]
                            }`
                      }
                    >
                      {isDigitGame
                        ? String(number)
                        : String(number).padStart(2, "0")}
                    </div>
                  ))}
                </div>
              </div>

              {/* Jackpot and Winner Information */}
              <div className="grid grid-cols-2 border-t border-slate-100">
                <div className="px-4 py-3 sm:px-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Jackpot Prize
                  </p>

                  <p className="mt-1 text-sm font-extrabold text-[#173653]">
                    {draw.jackpot !== null
                      ? currencyFormatter.format(draw.jackpot)
                      : "N/A"}
                  </p>
                </div>

                <div className="border-l border-slate-100 bg-[#FFF8E5] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-1.5">
                    <Trophy size={13} className="text-[#B18A2D]" />

                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A6510]">
                      Jackpot Winners
                    </p>
                  </div>

                  <p className="mt-1 text-lg font-extrabold tabular-nums text-[#173653]">
                    {draw.winners ?? "N/A"}
                    <span className="ml-1 text-xs font-semibold text-slate-500">
                      {draw.winners === 1 ? "Winner" : "Winners"}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="mt-4 text-[11px] text-slate-400">
        Past results do not predict future lottery results.
      </p>
    </section>
  );
}
