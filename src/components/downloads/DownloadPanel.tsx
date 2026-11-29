"use client";

import { AlertTriangle, Check, Copy, Download, ExternalLink, KeyRound, ShieldCheck, Wifi } from "lucide-react";
import { useState } from "react";
import { DownloadButton, resolveDownloadVariant } from "@/components/downloads/DownloadButton";
import type { MigratedDownload } from "@/types/content";

interface DownloadPanelProps {
  downloads: MigratedDownload[];
  passwords: string[];
  compatibility: string[];
  originalUrl: string;
}

export function DownloadPanel({
  downloads,
  passwords,
  compatibility,
  originalUrl,
}: DownloadPanelProps) {
  const [copiedPw, setCopiedPw] = useState<string | null>(null);

  if (downloads.length === 0 && passwords.length === 0) return null;

  const hasShorteners = downloads.some(
    (d) => d.kind === "shortener" || d.kind === "redirect-page"
  );

  const handleCopy = async (password: string) => {
    try {
      await navigator.clipboard.writeText(password);
      setCopiedPw(password);
      setTimeout(() => setCopiedPw((curr) => (curr === password ? null : curr)), 2200);
    } catch {
      // clipboard denied fallback
    }
  };

  return (
    <section
      aria-labelledby="download-panel-heading"
      className="relative my-8 overflow-hidden rounded-[20px] border border-[#7957FF]/40 bg-[#141824]/95 p-5 shadow-[0_18px_50px_-22px_rgba(121,87,255,0.45)] sm:p-7"
    >
      {/* Soft top-right ambient violet aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#7957FF]/20 blur-[70px]"
      />

      <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A78BFA] uppercase">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Verified Original Links</span>
          </div>
          <h2
            id="download-panel-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]"
          >
            DOWNLOAD FILES
          </h2>
        </div>

        <a
          href={originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#7957FF]/50 hover:text-[#F8FAFC]"
        >
          <span>Original Post</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
        </a>
      </div>

      {compatibility.length > 0 && (
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E95B0]">
            <ShieldCheck className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
            Compatibility:
          </span>
          {compatibility.map((item) => (
            <span
              key={item}
              className="rounded-lg border border-white/[0.08] bg-[#1B2030] px-2.5 py-1 text-xs font-medium text-[#F8FAFC]"
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {passwords.length > 0 && (
        <div className="relative z-10 mt-4 rounded-xl border border-[#F59E0B]/30 bg-[#1B2030]/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <KeyRound className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Paste Password:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {passwords.map((pw) => {
                const isCopied = copiedPw === pw;
                return (
                  <button
                    key={pw}
                    type="button"
                    onClick={() => handleCopy(pw)}
                    aria-label={`Copy archive password ${pw}`}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0B0D14] px-3 py-1.5 font-mono text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#7957FF]"
                  >
                    <span>{pw}</span>
                    {isCopied ? (
                      <Check className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#8E95B0]" aria-hidden="true" />
                    )}
                    <span className="text-xs text-[#8E95B0]">
                      {isCopied ? "Copied" : "Copy"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {downloads.length > 0 && (
        <div className="relative z-10 mt-5 space-y-3">
          {downloads.map((dl, idx) => {
            const { variant, displayTitle } = resolveDownloadVariant(dl, idx === 0);
            return (
              <DownloadButton
                key={`${dl.url}-${idx}`}
                download={dl}
                variant={variant}
                displayTitle={displayTitle}
              />
            );
          })}
        </div>
      )}

      {hasShorteners && (
        <div className="relative z-10 mt-4 space-y-2.5">
          <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0D14]/80 p-3.5 text-xs leading-relaxed text-[#8E95B0]">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
              aria-hidden="true"
            />
            <p>
              Buttons above preserve the exact original URLs published by PES Unity (including
              legacy shorteners and mirror pages where used). Always scan downloaded archives before
              installing.
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-[#31C48D]/25 bg-[#1B2030]/80 p-3.5 text-xs leading-relaxed text-[#8E95B0]">
            <Wifi
              className="mt-0.5 h-4 w-4 shrink-0 text-[#31C48D]"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-[#F8FAFC]">Link not opening?</span>{" "}
              Use the <span className="font-semibold text-[#31C48D]">No VPN Link</span> above, or connect to a{" "}
              <span className="font-semibold text-[#A78BFA]">VPN</span> if the primary shortener is restricted by your local ISP.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
