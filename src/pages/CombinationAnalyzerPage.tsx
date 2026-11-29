import { useState } from "react";
import CombinationAnalyzer from "../components/analysis/CombinationAnalyzer";

const supportedGames = ["6-58", "6-55", "6-49", "6-45", "6-42"];

export default function CombinationAnalyzerPage() {
  const [selectedGame, setSelectedGame] = useState("6-58");

  return (
    <main className="min-w-0 space-y-8">
      {/* Page Heading */}
      <div className="mb-4 rounded-sm bg-[#123D68] p-6 sm:p-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9B34C]">
          LottoScope Archive
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
          Number Analyzer
        </h1>

        <p className="mt-2 text-sm text-blue-100/80">
          Submit your six-number combination and evaluate its historical
          statistical alignment using our analysis model.
        </p>
      </div>

      {/* Game Tabs */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Lotto Game
          </h2>
        </div>

        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex w-max min-w-full flex-nowrap gap-2">
            {supportedGames.map((game) => {
              const isActive = selectedGame === game;

              return (
                <button
                  key={game}
                  type="button"
                  onClick={() => setSelectedGame(game)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-sm border px-6 py-2 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "border-[#123D68] bg-[#123D68] text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#123D68] hover:bg-[#EDF2F6] hover:text-[#123D68]"
                  }`}
                >
                  {game.replace("-", "/")}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Analyzer */}
      <CombinationAnalyzer key={selectedGame} selectedGame={selectedGame} />

      {/* Disclaimer */}
      <p className="mt-8 text-xs leading-6 text-slate-400">
        Analysis scores represent historical statistical alignment, not winning
        probabilities or predictions of future lottery results.
      </p>
    </main>
  );
}
