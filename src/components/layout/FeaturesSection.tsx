
import {
  History,
  ChartColumn,
  ScanSearch,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: History,
    title: "Historical Results",
    description:
      "Browse previous lotto draws, winning combinations, draw dates, and available jackpot information across nine supported games.",
  },
  {
    number: "02",
    icon: ChartColumn,
    title: "Number Statistics",
    description:
      "Explore historical number frequency and identify which numbers appeared more or less often in previous draws.",
  },
  {
    number: "03",
    icon: ScanSearch,
    title: "Pattern Analysis",
    description:
      "Examine historical distributions, including odd and even compositions, number ranges, and other draw characteristics.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Ranked Combinations",
    description:
      "Explore algorithmically ranked number combinations evaluated using historical frequency, recent appearances, and statistical criteria.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C95750]">
            What you can explore
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173653] sm:text-4xl">
            More than just winning numbers.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Explore historical results through organized data,
            statistical analysis, and algorithmically ranked
            combinations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-14 grid border-l border-t border-slate-200 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="border-b border-r border-slate-200 p-7 transition-colors hover:bg-[#F8F8F6] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#EDF2F6] text-[#123D68]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-slate-400">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#173653]">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-5 text-xs leading-6 text-slate-500">
          Statistical insights and ranked combinations are for
          informational purposes only. They do not predict winning
          numbers or improve the probability of winning.
        </p>
      </div>
    </section>
  );
}
