"use client";

import { useEffect } from "react";
import { ADSTERRA_CONFIG } from "@/config/ads";

const SCRIPT_ID = "adsterra-social-bar";

export function AdsterraSocialBar() {
  useEffect(() => {
    if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.socialBar.enabled) {
      return;
    }

    // Prevent duplicate injection during client-side route changes
    if (document.getElementById(SCRIPT_ID)) {
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = ADSTERRA_CONFIG.socialBar.scriptUrl;
    script.setAttribute("data-cfasync", "false");
    script.async = true;

    document.body.appendChild(script);

    return () => {
      // Retain script in body across navigation to avoid re-initializing Social Bar
    };
  }, []);

  return null;
}
