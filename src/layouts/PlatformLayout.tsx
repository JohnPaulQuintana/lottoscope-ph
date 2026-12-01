import { useState } from "react";
import {
  LayoutDashboard,
  History,
  ChartColumn,
  Sparkles,
  ScanSearch,
  Menu,
  X,
} from "lucide-react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import BrandLogo from "../components/BrandLogo";

const navigation = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    path: "/app",
  },
  {
    label: "Draw Results",
    icon: History,
    path: "/app/results",
  },
  {
    label: "Analytics",
    icon: ChartColumn,
    path: "/app/analytics",
  },
  {
    label: "Predictions",
    icon: Sparkles,
    path: "/app/predictions",
  },
  {
    label: "Number Analyzer",
    icon: ScanSearch,
    path: "/app/analyzer",
  },
];

export default function PlatformLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const activePage =
    navigation.find((item) =>
      item.path === "/app"
        ? pathname === "/app"
        : pathname.startsWith(item.path),
    ) ?? navigation[0];

  const renderNavigation = (mobile = false) =>
    navigation.map((item) => {
      const Icon = item.icon;

      const isActive =
        item.path === "/app"
          ? pathname === "/app"
          : pathname.startsWith(item.path);

      return (
        <Link
          key={item.path}
          to={item.path}
          onClick={() => setMenuOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
            isActive
              ? "border-l-4 border-[#E7B943] bg-[#EDF2F6] text-[#123D68]"
              : "border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-[#123D68]"
          } ${mobile ? "py-4" : ""}`}
        >
          <Icon size={19} strokeWidth={1.8} />
          {item.label}
        </Link>
      );
    });

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F8FA] text-[#173653]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="flex h-17 items-center border-b border-slate-100 px-7">
          <Link to="/" className="flex items-center">
            <BrandLogo size={42} showTagline={false} />
          </Link>
        </div>

        <nav className="space-y-1 px-5 pt-8">
          <p className="mb-4 px-4 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          {renderNavigation()}
        </nav>

        <div className="mt-auto border-t border-slate-100 p-6">
          <p className="text-xs leading-5 text-slate-400">
            Independent lotto data and analytics platform.
          </p>
        </div>
      </aside>

      <div className="min-w-0 lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-50 flex h-17 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
          <Link to="/" className="flex items-center lg:hidden">
            <BrandLogo size={38} showTagline={false} />
          </Link>

          <span className="hidden text-sm font-semibold text-[#173653] lg:block">
            {activePage.label}
          </span>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden text-sm font-medium text-slate-500 hover:text-[#123D68] sm:block"
            >
              Back to website
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((previous) => !previous)}
              className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>

        {/* Mobile Navigation */}

        {menuOpen && (
          <div className="fixed inset-x-0 bottom-0 top-17 z-40 bg-[#F7F8FA] lg:hidden">
            <nav className="space-y-1 p-4">
              <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Main Menu
              </p>

              {navigation.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.path === "/app"
                    ? pathname === "/app"
                    : pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-4 py-3.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#E8EEF4] text-[#123D68]"
                        : "text-slate-600 hover:bg-white hover:text-[#123D68]"
                    }`}
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className={isActive ? "text-[#123D68]" : "text-slate-400"}
                    />

                    <span>{item.label}</span>

                    {isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C95750]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="absolute inset-x-4 bottom-5 border-t border-slate-200 pt-4">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-md px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-white hover:text-[#123D68]"
              >
                Back to website
                <span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
