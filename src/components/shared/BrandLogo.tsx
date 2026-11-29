import Link from "next/link";

interface BrandLogoProps {
  showBadge?: boolean;
  badgeText?: string;
  showTagline?: boolean;
  monochrome?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  showBadge = true,
  badgeText = "Football Gaming Community",
  showTagline = false,
  monochrome = false,
  size = "sm",
}: BrandLogoProps) {
  const iconSize = size === "lg" ? 48 : size === "md" ? 40 : 34;

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-95"
      aria-label="PES Unity Home"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 128 128"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_14px_rgba(121,87,255,0.35)]"
      >
        <defs>
          <linearGradient id="brandUGrad" x1="64" y1="10" x2="112" y2="114" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={monochrome ? "#CBD5E1" : "#A78BFA"} />
            <stop offset="100%" stopColor={monochrome ? "#64748B" : "#7957FF"} />
          </linearGradient>
        </defs>
        <path d="M24 27L64 8L104 27L98 32L64 16.5L30 32L24 27Z" fill="url(#brandUGrad)" />
        <circle cx="64" cy="28" r="10.5" fill="#F8FAFC" stroke="#0B0D14" strokeWidth="2" />
        <polygon points="64,22.5 68.5,25.8 66.8,31 61.2,31 59.5,25.8" fill="#0B0D14" />
        <path
          d="M64 17.8V22.5M73.5 24.5L68.5 25.8M70.5 35.5L66.8 31M57.5 35.5L61.2 31M54.5 24.5L59.5 25.8"
          stroke="#0B0D14"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M25 38H59V82H46.5V67H39.5V93L61 107V120L25 97V38ZM39.5 50V56H48V50H39.5Z"
          fill="#F8FAFC"
        />
        <path d="M67 43H80V94L89 88V38H103V97L67 120V43Z" fill="url(#brandUGrad)" />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`font-display font-bold tracking-tight italic ${
              size === "lg" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            <span className="text-[#F8FAFC]">PES</span>{" "}
            <span
              className={
                monochrome
                  ? "text-[#CBD5E1]"
                  : "bg-gradient-to-r from-[#7957FF] to-[#A78BFA] bg-clip-text text-transparent"
              }
            >
              UNITY
            </span>
          </span>

          {showBadge && (
            <span className="hidden rounded-full border border-[#7957FF]/40 bg-[#7957FF]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD] sm:inline-flex">
              {badgeText}
            </span>
          )}
        </div>

        {showTagline && (
          <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.18em] uppercase">
            <span className="text-[#F8FAFC]">YOUR FOOTBALL.</span>{" "}
            <span className="text-[#31C48D]">YOUR RULES.</span>
          </span>
        )}
      </div>
    </Link>
  );
}
