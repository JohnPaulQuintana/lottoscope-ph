
import type { SVGProps } from "react";

interface BrandLogoProps {
  size?: number;
  showTagline?: boolean;
  className?: string;
}

function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BilangLab symbol"
      {...props}
    >
      {/* Laboratory flask */}
      <path
        d="M24 9V24L13 44C10.5 48.5 14 54 19 54H45C50 54 53.5 48.5 51 44L40 24V9"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M24 9H40"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Liquid level */}
      <path
        d="M17 43H47"
        stroke="#E7B943"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Data points */}
      <circle cx="25" cy="35" r="3.5" fill="#E7B943" />
      <circle cx="37" cy="29" r="3.5" fill="#C95750" />
      <circle cx="39" cy="43" r="3.5" fill="currentColor" />
    </svg>
  );
}

export default function BrandLogo({
  size = 44,
  showTagline = true,
  className = "",
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className="flex shrink-0 items-center justify-center rounded-xl bg-[#123D68] text-white"
        style={{ width: size, height: size }}
      >
        <LogoMark className="h-[78%] w-[78%]" aria-hidden="true" />
      </div>

      <div className="flex flex-col items-start">
        <span className="text-xl font-bold leading-tight tracking-tight text-[#123D68]">
          Bilang
          <span className="text-[#C95750]">Lab</span>
          <span className="ml-1 text-[#C95750]">PH</span>
        </span>

        {showTagline && (
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-slate-500">
            PHILIPPINE LOTTERY ANALYTICS
          </span>
        )}
      </div>
    </div>
  );
}
