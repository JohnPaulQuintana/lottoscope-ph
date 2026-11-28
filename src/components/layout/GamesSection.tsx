import { ArrowUpRight } from "lucide-react";

const games = [
  {
    name: "Ultra Lotto",
    format: "6/58",
    type: "Combination",
    description: "Choose 6 numbers from 1 to 58.",
  },
  {
    name: "Grand Lotto",
    format: "6/55",
    type: "Combination",
    description: "Choose 6 numbers from 1 to 55.",
  },
  {
    name: "Super Lotto",
    format: "6/49",
    type: "Combination",
    description: "Choose 6 numbers from 1 to 49.",
  },
  {
    name: "Mega Lotto",
    format: "6/45",
    type: "Combination",
    description: "Choose 6 numbers from 1 to 45.",
  },
  {
    name: "Lotto",
    format: "6/42",
    type: "Combination",
    description: "Choose 6 numbers from 1 to 42.",
  },
  {
    name: "6D Lotto",
    format: "6 Digits",
    type: "Digit Game",
    description: "Explore historical six-digit results.",
  },
  {
    name: "4D Lotto",
    format: "4 Digits",
    type: "Digit Game",
    description: "Explore historical four-digit results.",
  },
  {
    name: "3D Lotto",
    format: "3 Digits",
    type: "Digit Game",
    description: "Explore historical three-digit results.",
  },
  {
    name: "2D Lotto",
    format: "2 Digits",
    type: "Digit Game",
    description: "Explore historical two-number results.",
  },
];

export default function GamesSection() {
  return (
    <section id="games" className="bg-[#F8F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C95750]">
              Supported games
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173653] sm:text-4xl">
              One place for your lotto data.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Explore historical results and available statistics across nine
              Philippine lotto games.
            </p>
          </div>

          <a
            href="/app"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#123D68] hover:text-[#C95750]"
          >
            Explore the platform
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game, index) => (
            <article
              key={game.format}
              className="group bg-white p-6 transition-colors hover:bg-[#FDFDFB] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="border border-slate-200 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {game.type}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold text-[#173653]">
                  {game.name}
                </h3>

                <p className="mt-1 text-3xl font-bold tracking-tight text-[#123D68]">
                  {game.format}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {game.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
