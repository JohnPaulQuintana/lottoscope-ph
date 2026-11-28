import {
  ArrowRight,
  ChartNoAxesCombined,
  History,
  ListOrdered,
} from "lucide-react";

export default function LandingHero() {
  return (
    <section className="overflow-hidden bg-[#F8F8F6]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        {/* Hero content */}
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

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="/app"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[#123D68] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#0D2F52]"
            >
              Explore LottoScope
              <ArrowRight size={18} />
            </a>

            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-[#173653] transition-colors hover:bg-slate-50"
            >
              Discover Features
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500">
            <span>9 Lotto Games</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />
            <span>Historical Results & Analytics</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />
            <span>No Account Required</span>
          </div>
        </div>

        {/* Platform capabilities */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="relative z-10 border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  LottoScope PH
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#173653]">
                  Explore the Platform
                </h2>
              </div>

              <ChartNoAxesCombined className="text-[#123D68]" size={25} />
            </div>

            <div className="space-y-6 py-7">
              {/* Historical Results */}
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

              {/* Number Analytics */}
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

              {/* Ranked Combinations */}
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
