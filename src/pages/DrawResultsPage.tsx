
import { useState } from "react";
import { CalendarDays, Clock3, Trophy } from "lucide-react";

import { useGames } from "../hooks/useGames";
import { useResults } from "../hooks/useResults";

const currencyFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
});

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

export default function DrawResultsPage() {
  const { data: gamesData } = useGames();

  const games = gamesData?.data.games ?? [];

  const [selectedGame, setSelectedGame] = useState("6-58");
  const [page, setPage] = useState(1);

  // Editable date filters
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Applied date filters
  const [appliedFrom, setAppliedFrom] = useState("");
  const [appliedTo, setAppliedTo] = useState("");

  const { data, isLoading, isError, error } = useResults(selectedGame, {
    page,
    limit: 20,
    from: appliedFrom || undefined,
    to: appliedTo || undefined,
  });

  const draws = data?.data.draws ?? [];
  const gameType = data?.data.game.type ?? "combination";
  const pagination = data?.data.pagination;

  const isDigitGame = gameType === "digit";

  function handleGameChange(game: string) {
    setSelectedGame(game);
    setPage(1);
  }

  function handleDateFilter() {
    setAppliedFrom(from);
    setAppliedTo(to);
    setPage(1);
  }

  function clearFilters() {
    setFrom("");
    setTo("");
    setAppliedFrom("");
    setAppliedTo("");
    setPage(1);
  }

  return (
    <div className="min-w-0">
      {/* Page Heading */}
      <div className="mb-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B18A2D]">
          LottoScope Archive
        </p>

        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#173653] sm:text-3xl">
          Draw Results
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Browse historical Philippine lotto draw results.
        </p>
      </div>

      {/* Game Selection */}
      <section className="mb-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Lotto Game
          </h2>

          <span className="text-xs text-slate-400">
            {games.length} games
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {games.map((game) => {
            const isActive = selectedGame === game.slug;

            return (
              <button
                key={game.slug}
                type="button"
                onClick={() => handleGameChange(game.slug)}
                aria-pressed={isActive}
                className={`shrink-0 border px-4 py-2.5 text-xs font-bold transition-colors ${
                  isActive
                    ? "border-[#123D68] bg-[#123D68] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#123D68]"
                }`}
              >
                {game.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Date Filters */}
      <section className="mb-6 border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays size={17} className="text-[#123D68]" />

          <h2 className="text-sm font-bold text-[#173653]">
            Filter Draw Results
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end">
          <div>
            <label
              htmlFor="date-from"
              className="mb-1.5 block text-xs font-semibold text-slate-500"
            >
              From
            </label>

            <input
              id="date-from"
              type="date"
              value={from}
              max={to || undefined}
              onChange={(event) => setFrom(event.target.value)}
              className="h-10 w-full border border-slate-200 px-3 text-sm text-slate-700 outline-none focus:border-[#123D68]"
            />
          </div>

          <div>
            <label
              htmlFor="date-to"
              className="mb-1.5 block text-xs font-semibold text-slate-500"
            >
              To
            </label>

            <input
              id="date-to"
              type="date"
              value={to}
              min={from || undefined}
              onChange={(event) => setTo(event.target.value)}
              className="h-10 w-full border border-slate-200 px-3 text-sm text-slate-700 outline-none focus:border-[#123D68]"
            />
          </div>

          <button
            type="button"
            onClick={handleDateFilter}
            className="h-10 bg-[#123D68] px-5 text-xs font-bold text-white hover:bg-[#0B2D4D]"
          >
            Apply Filters
          </button>

          <button
            type="button"
            onClick={clearFilters}
            className="h-10 border border-slate-200 px-5 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Clear
          </button>
        </div>
      </section>

      {/* Archive Summary */}
      <section className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#173653]">
            {data?.data.game.name ?? "Lotto Results"}
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            {pagination
              ? `${pagination.totalRecords.toLocaleString("en-PH")} records found`
              : "Loading records..."}
          </p>
        </div>

        {pagination && (
          <span className="text-xs font-semibold text-slate-500">
            Page {pagination.page} of {pagination.totalPages}
          </span>
        )}
      </section>

      {/* Loading */}
      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse border border-slate-200 bg-white"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-[#C95750]">
            Unable to load draw results.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {error instanceof Error
              ? error.message
              : "An unexpected error occurred."}
          </p>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !isError && draws.length === 0 && (
        <div className="border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#173653]">
            No draw records found.
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Try changing your selected game or date filters.
          </p>
        </div>
      )}

      {/* Results */}
      {!isLoading && !isError && draws.length > 0 && (
        <div className="space-y-3">
          {draws.map((draw) => (
            <article
              key={`${draw.game}-${draw.date}-${draw.time}`}
              className="border border-slate-200 bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#FAFAF8] px-4 py-3 sm:px-5">
                <div>
                  <p className="text-sm font-bold text-[#173653]">
                    {formatDrawDate(draw.date)}
                  </p>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock3 size={12} />
                    {formatDrawTime(draw.time)}
                  </p>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {draw.name}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 px-4 py-5 sm:gap-3 sm:px-5">
                {draw.numbers.map((number, index) => (
                  <div
                    key={`${draw.date}-${number}-${index}`}
                    className={
                      isDigitGame
                        ? "flex h-11 w-10 items-center justify-center border border-[#123D68] bg-[#EAF1F8] text-base font-black text-[#123D68] sm:h-12 sm:w-11"
                        : `flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-black sm:h-12 sm:w-12 sm:text-base ${
                            ballStyles[index % ballStyles.length]
                          }`
                    }
                  >
                    {isDigitGame
                      ? String(number)
                      : String(number).padStart(2, "0")}
                  </div>
                ))}
              </div>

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

                  <p className="mt-1 text-lg font-extrabold text-[#173653]">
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

      {/* Pagination */}
      {!isLoading && !isError && pagination && pagination.totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-slate-200 bg-white px-4 py-3">
          <button
            type="button"
            disabled={!pagination.hasPreviousPage}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-xs font-semibold text-slate-500">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            type="button"
            disabled={!pagination.hasNextPage}
            onClick={() => setPage((current) => current + 1)}
            className="border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      <p className="mt-5 text-[11px] text-slate-400">
        Historical results are for reference and do not predict future lottery
        results.
      </p>
    </div>
  );
}
