"use client";

import { ExternalLink, Sparkles } from "lucide-react";
import { ADSTERRA_CONFIG } from "@/config/ads";

interface SponsoredDirectLinkProps {
  variant?: "card" | "banner" | "badge" | "footer";
  className?: string;
  customLabel?: string;
}

/**
 * Sponsored Direct Link Component
 *
 * Implements the advertising-network direct / social destination link
 * with strict user-controlled navigation:
 * - Opens ONLY on explicit user click
 * - Opens in a new tab (target="_blank", rel="noopener noreferrer")
 * - Zero automatic redirects or popups
 * - Distinctly labeled as "Sponsored" so visitors never confuse it with downloads
 * - Fully responsive across mobile, tablet, and desktop
 */
export function SponsoredDirectLink({
  variant = "banner",
  className = "",
  customLabel,
}: SponsoredDirectLinkProps) {
  if (!ADSTERRA_CONFIG.enabled || !ADSTERRA_CONFIG.directLink.enabled) {
    return null;
  }

  const { url, label, shortLabel } = ADSTERRA_CONFIG.directLink;
  const displayLabel = customLabel || label;

  if (variant === "footer") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit sponsored partner (opens in new tab)"
        className={`inline-flex items-center gap-1.5 text-xs text-[#8E95B0] transition-colors hover:text-[#A78BFA] ${className}`}
      >
        <Sparkles className="h-3 w-3 text-[#7957FF]" aria-hidden="true" />
        <span>{shortLabel}</span>
        <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "badge") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${displayLabel} (Sponsored link, opens in new tab)`}
        className={`group inline-flex items-center gap-2 rounded-xl border border-[#7957FF]/30 bg-[#141824] px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1] transition-all hover:border-[#7957FF]/70 hover:bg-[#1B2030] hover:text-[#F8FAFC] ${className}`}
      >
        <span className="rounded bg-[#7957FF]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#A78BFA] uppercase">
          Sponsored
        </span>
        <span className="truncate">{shortLabel}</span>
        <ExternalLink className="h-3.5 w-3.5 text-[#8E95B0] transition-transform group-hover:translate-x-0.5 group-hover:text-[#A78BFA]" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "card") {
    return (
      <aside
        aria-label="Sponsored Recommendation"
        className={`rounded-[20px] border border-[#7957FF]/25 bg-[#141824]/95 p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all hover:border-[#7957FF]/50 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A78BFA]">
            <Sparkles className="h-3.5 w-3.5 text-[#7957FF]" aria-hidden="true" />
            <span>Partner Recommendation</span>
          </div>
          <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-[9px] font-mono text-[#8E95B0]/70 uppercase">
            Ad
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">
          Support PES Unity by checking out exclusive gaming offers, hardware deals, and digital releases from our partner network.
        </p>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-[40px] w-full items-center justify-between rounded-xl border border-[#7957FF]/40 bg-[#1B2030] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:border-[#7957FF] hover:bg-[#7957FF]/20"
        >
          <span>{displayLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
        </a>
      </aside>
    );
  }

  // Default "banner" style: full-width subtle bar
  return (
    <div className={`w-full max-w-full ${className}`}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${displayLabel} (Sponsored partner link, opens in new tab)`}
        className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#141824]/80 px-4 py-3 text-xs transition-all hover:border-[#7957FF]/50 hover:bg-[#1B2030]"
      >
        <div className="flex items-center gap-2.5">
          <span className="rounded bg-[#7957FF]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#A78BFA] uppercase">
            Sponsored
          </span>
          <span className="font-medium text-[#CBD5E1] transition-colors group-hover:text-[#F8FAFC]">
            {displayLabel}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#8E95B0] transition-colors group-hover:text-[#A78BFA]">
          <span>Visit Partner</span>
          <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </a>
    </div>
  );
}

// Convenient alias matching Adsterra Smartlink naming
export { SponsoredDirectLink as SponsoredSmartlink };
