"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";

interface ShareActionsProps {
  title: string;
  slug: string;
}

export function ShareActions({ title, slug }: ShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") return window.location.href;
    return `/posts/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: getUrl() });
        return;
      } catch {
        // user cancelled or unsupported
      }
    }
    await handleCopy();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#232732] bg-[#171A21] px-3 py-1.5 text-xs font-semibold text-[#B2B8C4] transition-colors hover:border-[#323846] hover:text-[#F4F5F7]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{copied ? "Link Copied" : "Copy Link"}</span>
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#232732] bg-[#171A21] px-3 py-1.5 text-xs font-semibold text-[#B2B8C4] transition-colors hover:border-[#323846] hover:text-[#F4F5F7]"
      >
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share</span>
      </button>
    </div>
  );
}
