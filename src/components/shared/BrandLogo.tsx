import Link from "next/link";

interface BrandLogoProps {
  showBadge?: boolean;
}

export function BrandLogo({ showBadge = true }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-95"
      aria-label="PES Unity Home"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(112,71,255,0.35)]"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill="#10101A"
          stroke="#7047FF"
          strokeOpacity="0.6"
          strokeWidth="1.75"
        />
        <path
          d="M12.5 11.5H23.5C26.5 11.5 28.5 13.3 28.5 16.2C28.5 19.1 26.5 20.9 23.5 20.9H16.5V28.5H12.5V11.5Z"
          fill="#F8FAFC"
        />
        <path
          d="M16.5 14.9V17.5H22.8C23.9 17.5 24.6 16.9 24.6 16.2C24.6 15.5 23.9 14.9 22.8 14.9H16.5Z"
          fill="#10101A"
        />
        <path d="M21 22.5H28.5L23.5 29H18.2L21 22.5Z" fill="#7047FF" />
      </svg>

      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC] sm:text-xl">
          PES <span className="text-[#A78BFA]">UNITY</span>
        </span>
        {showBadge && (
          <span className="hidden rounded-full border border-[#7047FF]/35 bg-[#7047FF]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD] sm:inline-flex">
            Football Gaming Community
          </span>
        )}
      </div>
    </Link>
  );
}
