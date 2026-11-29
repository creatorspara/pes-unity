"use client";

import { useId } from "react";
import { ADSTERRA_CONFIG, type AdBannerFormat } from "@/config/ads";

interface AdsterraBannerProps {
  format: AdBannerFormat;
  className?: string;
  showLabel?: boolean;
}

/**
 * Standard Adsterra Iframe Display Banner
 *
 * Uses isolated iframe encapsulation so:
 * 1. Each banner's atOptions is completely isolated to its iframe window,
 *    preventing multiple banners from overwriting one another's configuration.
 * 2. External document.write / DOM modifications are contained without breaking
 *    the parent React hydration tree.
 * 3. Dimensions are strictly reserved to prevent Cumulative Layout Shift (CLS).
 * 4. max-w-full and overflow-hidden prevent horizontal overflow.
 */
export function AdsterraBanner({
  format,
  className = "",
  showLabel = true,
}: AdsterraBannerProps) {
  const banner = ADSTERRA_CONFIG.banners[format];
  const uniqueId = useId();

  if (!ADSTERRA_CONFIG.enabled || !banner) {
    return null;
  }

  // Exact publisher iframe script template isolated within srcDoc
  const iframeSrcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>
</head>
<body>
  <script type="text/javascript">
    atOptions = {
      'key': '${banner.key}',
      'format': 'iframe',
      'height': ${banner.height},
      'width': ${banner.width},
      'params': {}
    };
  </script>
  <script type="text/javascript" data-cfasync="false" src="${banner.scriptUrl}"></script>
</body>
</html>`;

  return (
    <div
      data-ad-unit={`adsterra-${format}`}
      className={`relative mx-auto my-4 flex flex-col items-center justify-center overflow-hidden max-w-full ${className}`}
    >
      {showLabel && (
        <span
          aria-hidden="true"
          className="mb-1 block text-[10px] font-mono tracking-widest text-[#8E95B0]/60 uppercase"
        >
          Advertisement
        </span>
      )}
      <div
        className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-[#0E121D]/60 shadow-inner flex items-center justify-center max-w-full"
        style={{
          width: `${banner.width}px`,
          height: `${banner.height}px`,
          maxWidth: "100%",
        }}
      >
        <iframe
          id={`ad-frame-${format}-${uniqueId.replace(/:/g, "")}`}
          title={`Adsterra ${format} Advertisement`}
          srcDoc={iframeSrcDoc}
          width={banner.width}
          height={banner.height}
          scrolling="no"
          style={{
            width: `${banner.width}px`,
            height: `${banner.height}px`,
            border: "none",
            overflow: "hidden",
            display: "block",
            maxWidth: "100%",
          }}
          loading="lazy"
        />
      </div>
    </div>
  );
}
