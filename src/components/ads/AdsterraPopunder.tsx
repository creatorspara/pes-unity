"use client";

import { useEffect } from "react";
import { ADSTERRA_CONFIG } from "@/config/ads";

const SCRIPT_ID = "adsterra-popunder";

/**
 * Adsterra Popunder Script
 * DISABLED BY DEFAULT as required by configuration.
 * Will only load when ADSTERRA_CONFIG.popunder.enabled === true.
 */
export function AdsterraPopunder() {
  useEffect(() => {
    // Explicit guard: Popunder is strictly disabled by default
    if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.popunder.enabled) {
      return;
    }

    if (document.getElementById(SCRIPT_ID)) {
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = ADSTERRA_CONFIG.popunder.scriptUrl;
    script.setAttribute("data-cfasync", "false");
    script.async = true;

    document.body.appendChild(script);
  }, []);

  return null;
}
