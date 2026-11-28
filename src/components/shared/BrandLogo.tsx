import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-md py-1 pr-2 text-left transition-opacity hover:opacity-95"
      aria-label="PES Unity Home"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 2L35 7.5V19.5C35 28.4 28.6 35.8 20 38.5C11.4 35.8 5 28.4 5 19.5V7.5L20 2Z"
          fill="#171A21"
          stroke="#323846"
          strokeWidth="1.75"
        />
        <path
          d="M12 12H24.5C27.2 12 29 13.7 29 16.4C29 19.1 27.2 20.8 24.5 20.8H16.5V28H12V12Z"
          fill="#F4F5F7"
        />
        <path
          d="M16.5 15.6V17.4H23.5C24.4 17.4 25 16.9 25 16.5C25 16.1 24.4 15.6 23.5 15.6H16.5Z"
          fill="#171A21"
        />
        <path
          d="M21 22.5H28.5L23.5 29.5H18.5L21 22.5Z"
          fill="#D9232E"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-wide text-[#F4F5F7] sm:text-2xl">
          PES <span className="text-[#D9232E]">UNITY</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#848C9C] uppercase">
            Football Mod Archive
          </span>
        )}
      </div>
    </Link>
  );
}
