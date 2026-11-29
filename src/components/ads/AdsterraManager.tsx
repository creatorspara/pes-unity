"use client";

import { AdsterraPopunder } from "./AdsterraPopunder";
import { AdsterraSocialBar } from "./AdsterraSocialBar";

/**
 * Global Adsterra Manager
 *
 * Mounts in RootLayout:
 * - Social Bar (ENABLED globally, duplicate-protected)
 * - Popunder (DISABLED by default in ADSTERRA_CONFIG)
 */
export function AdsterraManager() {
  return (
    <>
      <AdsterraSocialBar />
      <AdsterraPopunder />
    </>
  );
}
