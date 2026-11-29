"use client";

import Script from "next/script";
import { ADSTERRA_CONFIG } from "@/config/ads";

/**
 * Adsterra Social Bar Ad Script
 *
 * Exact Script:
 * <script data-cfasync="false" src="https://bauval.org/14/491807f6306dcc65df73c8e0d77e16f6"></script>
 *
 * Lifecycle & Safeguards:
 * - Uses Next.js Script manager with unique ID "adsterra-social-bar"
 * - Injected once per document lifecycle in RootLayout
 * - Deduplicated across React re-renders and client route transitions
 * - Passes data-cfasync="false"
 */
export function AdsterraSocialBar() {
  if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.socialBar.enabled) {
    return null;
  }

  return (
    <Script
      id="adsterra-social-bar"
      src={ADSTERRA_CONFIG.socialBar.scriptUrl}
      strategy="afterInteractive"
      data-cfasync="false"
    />
  );
}
