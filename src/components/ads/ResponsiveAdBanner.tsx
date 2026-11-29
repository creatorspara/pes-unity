"use client";

import { AdsterraBanner } from "./AdsterraBanner";
import type { AdBannerFormat } from "@/config/ads";

interface ResponsiveAdBannerProps {
  desktopFormat?: "728x90" | "468x60";
  mobileFormat?: "320x50";
  className?: string;
  showLabel?: boolean;
}

/**
 * Responsive Ad Banner
 *
 * Automatically renders a 728×90 (or 468×60) banner on desktop screens
 * and seamlessly swaps to a 320×50 banner on mobile devices.
 * Guarantees zero horizontal overflow on small mobile screens.
 */
export function ResponsiveAdBanner({
  desktopFormat = "728x90",
  mobileFormat = "320x50",
  className = "",
  showLabel = true,
}: ResponsiveAdBannerProps) {
  return (
    <div className={`w-full flex justify-center ${className}`}>
      {/* Desktop Banner (hidden on mobile) */}
      <div className={desktopFormat === "728x90" ? "hidden md:block" : "hidden sm:block"}>
        <AdsterraBanner
          format={desktopFormat}
          showLabel={showLabel}
        />
      </div>

      {/* Mobile Banner (visible only on mobile) */}
      <div className={desktopFormat === "728x90" ? "block md:hidden" : "block sm:hidden"}>
        <AdsterraBanner
          format={mobileFormat}
          showLabel={showLabel}
        />
      </div>
    </div>
  );
}
