
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "../BrandLogo";

export default function LandingFooter() {
  return (
    <footer className="bg-[#123D68] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <BrandLogo
              size={42}
              className="[&>div:first-child]:bg-white [&>div:first-child]:text-[#123D68] [&_span]:text-white!"
            />

            <p className="mt-5 text-sm leading-7 text-white/70">
              An independent platform for exploring Philippine lotto
              results, historical data, and statistical insights.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <div>
              <h3 className="text-sm font-semibold">Explore</h3>

              <nav className="mt-5 flex flex-col gap-4">
                <a
                  href="#features"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Features
                </a>

                <a
                  href="#games"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Lotto Games
                </a>

                <a
                  href="#about"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  About
                </a>
              </nav>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Platform</h3>

              <nav className="mt-5 flex flex-col gap-4">
                <a
                  href="/app"
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  Open Platform
                  <ArrowUpRight size={14} />
                </a>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6">
          <p className="text-xs leading-6 text-white/60">
            BilangLab PH is an independent analytics project and is not
            affiliated with or endorsed by the Philippine Charity
            Sweepstakes Office (PCSO). Historical statistics do not
            predict or guarantee future lottery outcomes. Please play
            responsibly.
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} BilangLab PH. All rights reserved.
            </p>

            <p className="text-xs text-white/60">
              Designed & Developed by{" "}
              <span className="font-semibold text-white">JP Quintana</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
