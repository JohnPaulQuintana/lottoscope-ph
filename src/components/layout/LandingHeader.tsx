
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="/"
          aria-label="LottoScope PH home"
          onClick={closeMenu}
          className="shrink-0"
        >
          <BrandLogo size={42} showTagline={false} />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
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

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="/app"
            className="inline-flex items-center gap-2 rounded-md bg-[#123D68] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D2F52]"
          >
            Explore Platform
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-md text-[#123D68] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D68] md:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-5 py-4 shadow-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#123D68]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/app"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-md bg-[#123D68] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D2F52]"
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
