import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import BrandLogo from "../BrandLogo";

export default function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: "Features", href: "#features" },
    { label: "Lotto Games", href: "#games" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="relative z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="/" aria-label="LottoScope PH home">
          <BrandLogo size={42} showTagline={false} />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#123D68]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="/app"
            className="inline-flex items-center gap-2 rounded-md bg-[#123D68] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D2F52]"
          >
            Explore Platform
            <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md text-[#123D68] hover:bg-slate-100 md:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white p-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/app"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#123D68] px-4 py-3 text-sm font-semibold text-white"
            >
              Explore Platform
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
