import { Cloud, Coffee, ExternalLink, FolderDown, HardDrive, Server, ShieldCheck, Sparkles } from "lucide-react";
import type { MigratedDownload } from "@/types/content";

export type DownloadButtonVariant =
  | "primary"
  | "kofi"
  | "no-vpn"
  | "google-drive"
  | "mediafire"
  | "mega"
  | "mirror";

export function resolveDownloadVariant(
  download: MigratedDownload,
  isFirst: boolean
): { variant: DownloadButtonVariant; displayTitle: string } {
  const hay = `${download.provider} ${download.label} ${download.url}`.toLowerCase();

  if (hay.includes("ko-fi.com") || hay.includes("ko-fi") || hay.includes("kofi")) {
    return {
      variant: "kofi",
      displayTitle: "Ko-fi Premium Direct Download",
    };
  }

  if (hay.includes("no vpn") || hay.includes("lnbzi")) {
    return {
      variant: "no-vpn",
      displayTitle: "No VPN Download Mirror",
    };
  }

  let providerLabel = "Mirror Download";
  let variant: DownloadButtonVariant = "mirror";

  if (hay.includes("google drive") || hay.includes("drive.google") || hay.includes("gdrive")) {
    providerLabel = "Google Drive";
    variant = "google-drive";
  } else if (hay.includes("mediafire")) {
    providerLabel = "MediaFire";
    variant = "mediafire";
  } else if (hay.includes("mega.nz") || hay.includes("mega")) {
    providerLabel = "MEGA";
    variant = "mega";
  }

  if (isFirst) {
    return {
      variant: "primary",
      displayTitle:
        providerLabel !== "Mirror Download"
          ? `Primary Download (${providerLabel})`
          : "Primary Download",
    };
  }

  return { variant, displayTitle: providerLabel };
}

interface DownloadButtonProps {
  download: MigratedDownload;
  variant: DownloadButtonVariant;
  displayTitle: string;
}

function VariantIcon({ variant }: { variant: DownloadButtonVariant }) {
  switch (variant) {
    case "primary":
      return <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "kofi":
      return <Coffee className="h-4 w-4 shrink-0 text-[#13C3FF]" aria-hidden="true" />;
    case "no-vpn":
      return <ShieldCheck className="h-4 w-4 shrink-0 text-[#31C48D]" aria-hidden="true" />;
    case "google-drive":
      return <HardDrive className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />;
    case "mediafire":
      return <FolderDown className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />;
    case "mega":
      return <Cloud className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />;
    default:
      return <Server className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />;
  }
}

export function DownloadButton({ download, variant, displayTitle }: DownloadButtonProps) {
  const isPrimary = variant === "primary";
  const isKofi = variant === "kofi";
  const isNoVpn = variant === "no-vpn";

  const showSubLabel =
    download.label &&
    download.label.toLowerCase() !== "download mirror" &&
    download.label.toLowerCase() !== "download" &&
    download.label.toLowerCase() !== displayTitle.toLowerCase();

  return (
    <a
      href={download.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${displayTitle} (${download.host}) — opens external URL in new tab`}
      className={
        isKofi
          ? "group flex min-h-[58px] w-full items-center justify-between gap-3 rounded-xl border border-[#13C3FF]/45 bg-gradient-to-r from-[#13C3FF]/20 via-[#141824] to-[#7957FF]/20 px-5 py-3 text-[#F8FAFC] shadow-[0_0_28px_rgba(19,195,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#13C3FF] hover:shadow-[0_0_36px_rgba(19,195,255,0.5)]"
          : isNoVpn
          ? "group flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border border-[#31C48D]/45 bg-gradient-to-r from-[#31C48D]/15 via-[#141824] to-[#7957FF]/15 px-5 py-3 text-[#F8FAFC] shadow-[0_0_24px_rgba(49,196,141,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#31C48D] hover:shadow-[0_0_32px_rgba(49,196,141,0.45)]"
          : isPrimary
          ? "group flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl bg-[#7957FF] px-5 py-3 text-white shadow-[0_0_24px_rgba(121,87,255,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6442EB] hover:shadow-[0_0_32px_rgba(121,87,255,0.65)]"
          : "group flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border border-white/[0.14] bg-[#1B2030]/90 px-4 py-3 text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7957FF]/60 hover:bg-[#22283C]"
      }
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={
            isKofi
              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#13C3FF]/45 bg-[#13C3FF]/20 shadow-[0_0_12px_rgba(19,195,255,0.35)]"
              : isNoVpn
              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#31C48D]/45 bg-[#31C48D]/20 shadow-[0_0_12px_rgba(49,196,141,0.35)]"
              : isPrimary
              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15"
              : "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#141824]"
          }
        >
          <VariantIcon variant={variant} />
        </span>

        <div className="min-w-0 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={
                isKofi
                  ? "font-display text-sm font-bold tracking-tight text-[#F8FAFC] sm:text-base flex items-center gap-1.5"
                  : isNoVpn
                  ? "font-display text-sm font-bold tracking-tight text-[#F8FAFC] sm:text-base flex items-center gap-1.5"
                  : "font-display text-sm font-bold tracking-tight sm:text-base"
              }
            >
              {displayTitle}
            </span>
            <span
              className={
                isKofi
                  ? "rounded-full border border-[#13C3FF]/50 bg-[#13C3FF]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#13C3FF] uppercase tracking-wider"
                  : isNoVpn
                  ? "rounded-full border border-[#31C48D]/50 bg-[#31C48D]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#31C48D] uppercase tracking-wider"
                  : isPrimary
                  ? "rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-medium text-white"
                  : "rounded-full border border-white/[0.08] bg-[#141824] px-2 py-0.5 font-mono text-[10px] text-[#8E95B0]"
              }
            >
              {isKofi ? "Premium Direct" : isNoVpn ? "No VPN Required" : download.host}
            </span>
          </div>
          {showSubLabel && (
            <p
              className={
                isKofi
                  ? "mt-0.5 truncate text-xs text-[#CBD5E1]"
                  : isNoVpn
                  ? "mt-0.5 truncate text-xs text-[#A7F3D0]"
                  : isPrimary
                  ? "mt-0.5 truncate text-xs text-white/85"
                  : "mt-0.5 truncate text-xs text-[#8E95B0]"
              }
            >
              {download.label}
            </p>
          )}
        </div>
      </div>

      <ExternalLink
        className={
          isKofi
            ? "h-4 w-4 shrink-0 text-[#13C3FF] transition-transform group-hover:translate-x-0.5"
            : isNoVpn
            ? "h-4 w-4 shrink-0 text-[#31C48D] transition-transform group-hover:translate-x-0.5"
            : isPrimary
            ? "h-4 w-4 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
            : "h-4 w-4 shrink-0 text-[#8E95B0] transition-transform group-hover:translate-x-0.5 group-hover:text-[#A78BFA]"
        }
        aria-hidden="true"
      />
    </a>
  );
}
