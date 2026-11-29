"use client";

import Script from "next/script";
import { ADSTERRA_CONFIG } from "@/config/ads";

/**
 * Adsterra Popunder Ad Script
 * Integration: JavaScript SYNC / afterInteractive (Next.js lifecycle)
 *
 * Exact Script:
 * <script data-cfasync="false" src="https://abscloud.org/1/5eaf6cc88d27e2bdca76a02f9c173e9d"></script>
 *
 * Lifecycle & Safeguards:
 * - Uses Next.js Script manager with unique ID "adsterra-popunder"
 * - Injected once per page/document lifecycle
 * - Deduplicated across React re-renders and client route transitions
 * - Passes data-cfasync="false"
 * - Does not intercept downloads or create custom forced redirects
 */
export function AdsterraPopunder() {
  if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.popunder.enabled) {
    return null;
  }

  return (
    <Script
      id="adsterra-popunder"
      src={ADSTERRA_CONFIG.popunder.scriptUrl}
      strategy="afterInteractive"
      data-cfasync="false"
    />
  );
}
