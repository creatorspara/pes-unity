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
        // cancelled
      }
    }
    await handleCopy();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#31C48D]" aria-hidden="true" />
        ) : (
          <Link2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
        )}
        <span>{copied ? "Link Copied" : "Copy Link"}</span>
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
      >
        <Share2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
        <span>Share</span>
      </button>
    </div>
  );
}
