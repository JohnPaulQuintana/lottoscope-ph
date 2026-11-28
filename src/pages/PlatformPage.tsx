
import { useState } from "react";

import { useGames } from "../hooks/useGames";
import LatestDrawsSection from "../components/dashboard/LatestDrawsSection";

export default function PlatformPage() {
  const [selectedGame, setSelectedGame] = useState("6-58");

  const { data, isLoading, isError, error, refetch } = useGames();

  const games = data?.data.games ?? [];

  return (
    <>
      {/* Game Selector */}
      <section className="min-w-0">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-bold">Lotto Results</h1>

          {!isLoading && !isError && (
            <span className="text-xs font-medium text-slate-500">
              {games.length} games
            </span>
          )}
        </div>

        {isLoading && (
          <div className="flex gap-2 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-14 min-w-32 animate-pulse bg-white"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-[#C95750]">
              Unable to load lotto games.
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred."}
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 text-sm font-semibold text-[#123D68] hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !isError && games.length > 0 && (
          <div
            className="w-full max-w-full overflow-x-auto overscroll-x-contain"
            style={{
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "thin",
            }}
          >
            <div
              role="tablist"
              aria-label="Select lotto game"
              className="flex w-max min-w-full border-b border-slate-200"
            >
              {games.map((game) => {
                const isActive = selectedGame === game.slug;

                return (
                  <button
                    key={game.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedGame(game.slug)}
                    className={`flex min-h-14.5 shrink-0 flex-col justify-center border-b-[3px] px-4 text-left ${
                      isActive
                        ? "border-[#E7B943] bg-white text-[#123D68]"
                        : "border-transparent text-slate-500 hover:bg-white hover:text-[#123D68]"
                    }`}
                  >
                    <span className="whitespace-nowrap text-xs font-bold sm:text-sm">
                      {game.name}
                    </span>

                    <span
                      className={`mt-1 whitespace-nowrap text-[10px] ${
                        isActive
                          ? "font-semibold text-[#A77A13]"
                          : "text-slate-400"
                      }`}
                    >
                      {game.type === "combination"
                        ? `${game.pickCount} numbers`
                        : `${game.digitCount ?? ""}-digit game`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Latest Results */}
      <LatestDrawsSection game={selectedGame} />

      {/* Disclaimer */}
      <p className="mt-10 text-xs leading-6 text-slate-400">
        Historical data is for informational purposes only. Statistical
        analysis does not guarantee future lottery results.
      </p>
    </>
  );
}
