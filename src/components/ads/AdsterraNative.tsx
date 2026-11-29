"use client";

import { useEffect, useRef } from "react";
import { ADSTERRA_CONFIG } from "@/config/ads";

interface AdsterraNativeProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Adsterra Native Banner
 *
 * Renders the required container <div id="container-23c3a4cc568a89d1846694c61794e1a9"></div>
 * and ensures the container is already mounted in the DOM before injecting the publisher script.
 */
export function AdsterraNative({
  className = "",
  showLabel = true,
}: AdsterraNativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.native.enabled) {
      return;
    }

    const { containerId, scriptUrl } = ADSTERRA_CONFIG.native;
    const targetEl = document.getElementById(containerId);
    if (!targetEl) {
      return;
    }

    // Check if script is already present in container
    const existingScript = targetEl.querySelector("script");
    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");

    targetEl.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (targetEl.contains(script)) {
        targetEl.removeChild(script);
      }
    };
  }, []);

  if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.native.enabled) {
    return null;
  }

  const { containerId } = ADSTERRA_CONFIG.native;

  return (
    <section
      aria-label="Sponsored Content"
      data-ad-unit="adsterra-native"
      className={`relative my-8 overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-4 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] ${className}`}
    >
      {showLabel && (
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
          <span className="text-[10px] font-mono tracking-widest text-[#8E95B0]/70 uppercase">
            Sponsored Recommendations
          </span>
          <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-[9px] font-mono text-[#8E95B0]/60 uppercase">
            Ad
          </span>
        </div>
      )}

      {/* Container required by Adsterra Native script */}
      <div
        ref={containerRef}
        id={containerId}
        className="min-h-[140px] w-full flex items-center justify-center overflow-hidden"
      />
    </section>
  );
}
