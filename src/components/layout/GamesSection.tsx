
import { Hash, Ticket } from "lucide-react";
import { useGames } from "../../hooks/useGames";

export default function GamesSection() {
  const { data, isLoading, isError } = useGames();

  const games = data?.data.games ?? [];

  const getGameFormat = (game: (typeof games)[number]) => {
    if (game.type === "digit") {
      return `${game.digitCount}-digit result`;
    }

    return `${game.pickCount} numbers from ${game.minNumber}–${game.maxNumber}`;
  };

  return (
    <section id="games" className="bg-[#F8F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C95750]">
            Supported games
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173653] sm:text-4xl">
            Philippine lotto games, all in one place.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Browse historical draw results across supported Philippine
            lotto games and explore the data behind previous draws.
          </p>
        </div>

        {isLoading && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                className="h-44 animate-pulse border border-slate-200 bg-white"
              />
            ))}
          </div>
        )}

        {isError && (
          <p className="mt-10 text-sm text-red-600">
            Unable to load lotto games. Please try again later.
          </p>
        )}

        {!isLoading && !isError && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game, index) => {
              const Icon =
                game.type === "digit" ? Hash : Ticket;

              return (
                <article
                  key={game.key}
                  className="border border-slate-200 bg-white p-6 transition-colors hover:border-[#123D68]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#EDF2F6] text-[#123D68]">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-semibold tracking-wider text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#173653]">
                    {game.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {getGameFormat(game)}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {game.type} game
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Historical results are available across all supported games.
          Advanced statistics and ranked combinations are available
          for supported six-number combination games.
        </p>
      </div>
    </section>
  );
}
