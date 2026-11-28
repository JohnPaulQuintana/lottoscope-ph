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
      aria-label="LottoScope symbol"
      {...props}
    >
      <circle cx="27" cy="27" r="18" stroke="currentColor" strokeWidth="4" />

      <path
        d="M40 40L54 54"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle cx="21" cy="21" r="3.5" fill="#E7B943" />
      <circle cx="33" cy="21" r="3.5" fill="#C95750" />
      <circle cx="27" cy="33" r="3.5" fill="currentColor" />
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

      <div className="flex flex-col">
        <span className="text-xl font-bold leading-tight tracking-tight text-[#123D68]">
          LottoScope
          <span className="ml-1 text-[#C95750]">PH</span>
        </span>

        {showTagline && (
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-slate-500">
            LOTTO DATA & ANALYTICS
          </span>
        )}
      </div>
    </div>
  );
}
