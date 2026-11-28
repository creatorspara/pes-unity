"use client";

import { AlertTriangle, Check, Copy, Download, ExternalLink, KeyRound, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { MigratedDownload } from "@/types/content";

interface DownloadDossierProps {
  title: string;
  downloads: MigratedDownload[];
  passwords: string[];
  compatibility: string[];
  originalUrl: string;
}

export function DownloadDossier({
  title,
  downloads,
  passwords,
  compatibility,
  originalUrl,
}: DownloadDossierProps) {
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
      // Fallback ignored if clipboard denied
    }
  };

  return (
    <section
      aria-labelledby="download-dossier-heading"
      className="my-8 rounded-[10px] border border-[#323846] bg-[#111318] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#232732] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F87171]">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Preserved Release Downloads</span>
          </div>
          <h2
            id="download-dossier-heading"
            className="mt-1 font-display text-2xl font-bold text-[#F4F5F7]"
          >
            Download Links &amp; Archive Notes
          </h2>
        </div>

        <a
          href={originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#232732] bg-[#171A21] px-3 py-1.5 text-xs font-medium text-[#B2B8C4] transition-colors hover:border-[#323846] hover:text-[#F4F5F7]"
        >
          <span>Original Blogger Post</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {compatibility.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#848C9C]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
            Compatibility:
          </span>
          {compatibility.map((item) => (
            <span
              key={item}
              className="rounded border border-[#232732] bg-[#171A21] px-2.5 py-1 text-xs font-medium text-[#F4F5F7]"
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {passwords.length > 0 && (
        <div className="mt-4 rounded-lg border border-[#323846] bg-[#171A21] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5F7]">
              <KeyRound className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Archive Password Required:</span>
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
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-md border border-[#323846] bg-[#090A0C] px-3 py-1.5 font-mono text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#D9232E]"
                  >
                    <span>{pw}</span>
                    {isCopied ? (
                      <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#848C9C]" aria-hidden="true" />
                    )}
                    <span className="text-xs text-[#848C9C]">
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
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {downloads.map((dl, idx) => (
            <a
              key={`${dl.url}-${idx}`}
              href={dl.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${dl.label} on ${dl.provider} for ${title} (opens external link in new tab)`}
              className="group flex min-h-[56px] items-center justify-between gap-3 rounded-lg border border-[#323846] bg-[#171A21] px-4 py-3 transition-colors hover:border-[#D9232E] hover:bg-[#1F242E]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#D9232E] px-2 py-0.5 text-[11px] font-bold text-white">
                    {dl.provider}
                  </span>
                  <span className="truncate font-mono text-[11px] text-[#848C9C]">
                    {dl.host}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-semibold text-[#F4F5F7] group-hover:text-white">
                  {dl.label}
                </p>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-[#B2B8C4] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F87171]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      )}

      {hasShorteners && (
        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#323846] bg-[#090A0C] p-3 text-xs leading-relaxed text-[#B2B8C4]">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
            aria-hidden="true"
          />
          <p>
            External links above preserve the exact original URLs published by the PES Unity team
            (some older 2020–2023 releases route through third-party link shorteners or mirror
            pages). Always inspect filenames before executing downloaded archives.
          </p>
        </div>
      )}
    </section>
  );
}
