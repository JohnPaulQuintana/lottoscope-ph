
import { Database, ShieldCheck, ChartNoAxesCombined } from "lucide-react";

const principles = [
  {
    icon: Database,
    title: "Historical data",
    description:
      "Explore recorded Philippine lotto results across supported games in one organized platform.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Statistical analysis",
    description:
      "Examine number frequencies, distributions, combinations, and historical patterns through data.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent insights",
    description:
      "Understand what historical statistics reveal without confusing analysis with guaranteed predictions.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C95750]">
              About BilangLab PH
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173653] sm:text-4xl">
              Explore the data behind every draw.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              BilangLab PH is an independent data exploration platform
              designed to make Philippine lotto history easier to browse,
              understand, and analyze.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              By bringing historical results and statistical tools
              together, we provide a clearer way to examine number
              patterns, explore combinations, and understand the data
              behind every draw.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-5 py-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EDF2F6] text-[#123D68]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-widest text-slate-400">
                      0{index + 1}
                    </p>

                    <h3 className="mt-1 text-base font-bold text-[#173653]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 px-1">
          <h3 className="text-sm font-bold text-[#173653]">
            Important information
          </h3>

          <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-500">
            BilangLab PH is an independent analytics project and is not
            affiliated with or endorsed by the Philippine Charity
            Sweepstakes Office (PCSO). Historical statistics cannot
            predict winning numbers or guarantee lottery outcomes.
            Please play responsibly.
          </p>
        </div>
      </div>
    </section>
  );
}
