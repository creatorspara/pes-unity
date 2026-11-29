"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  Flame,
  KeyRound,
  Lock,
  Plus,
  Share2,
  Sparkles,
  Unlock,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { PasteItem } from "@/types/paste";

interface PasteViewClientProps {
  initialPaste: PasteItem | null;
  initialRequiresPassword?: boolean;
  isExpired?: boolean;
  id: string;
}

export function PasteViewClient({
  initialPaste,
  initialRequiresPassword = false,
  isExpired = false,
  id,
}: PasteViewClientProps) {
  const [paste, setPaste] = useState<PasteItem | null>(initialPaste);
  const [requiresPassword, setRequiresPassword] = useState(initialRequiresPassword);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPasswordText, setShowPasswordText] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [unlocking, setUnlocking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;

    setUnlocking(true);
    setUnlockError(null);

    try {
      const res = await fetch(`/api/paste/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to unlock paste");
      }

      setPaste(data.paste);
      setRequiresPassword(false);
    } catch (err) {
      setUnlockError(err instanceof Error ? err.message : "Incorrect password");
    } finally {
      setUnlocking(false);
    }
  };

  const handleCopyContent = () => {
    if (!paste) return;
    navigator.clipboard.writeText(paste.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyShareLink = () => {
    const shareUrl = `https://paste-pesunity.vercel.app/${id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!paste) return;
    const blob = new Blob([paste.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${paste.title.replace(/[^a-z0-9_-]/gi, "_") || "paste"}_${id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // 1. Expired or Not Found State
  if (isExpired || (!paste && !requiresPassword)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-950/30 text-rose-400">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            {isExpired ? "This Paste Has Expired" : "Paste Not Found or Burned"}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#CBD5E1]">
            {isExpired
              ? "The creator set an expiration timer on this paste and its lifetime has concluded."
              : "This paste may have been a self-destructing one-time paste that was already burned after reading, or the link is invalid."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/paste"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(121,87,255,0.4)] hover:bg-[#6442EB]"
            >
              <Plus className="h-4 w-4" />
              <span>Create a New Paste</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#1B2030] px-4 text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to PES Unity</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Password Protected State
  if (requiresPassword) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/95 p-6 shadow-[0_16px_50px_-20px_rgba(121,87,255,0.4)] sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7957FF]/40 bg-[#7957FF]/15 text-[#A78BFA]">
            <Lock className="h-6 w-6" />
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
            Password Protected Paste
          </h1>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            This paste is encrypted. Enter the required password or shortener link to unlock.
          </p>

          {paste?.passwordHint && (
            <div className="mt-4 rounded-xl border border-[#31C48D]/35 bg-[#31C48D]/10 p-3.5 text-xs text-[#CBD5E1]">
              <div className="flex items-center gap-1.5 font-semibold text-[#31C48D]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Password Instructions / Hint:</span>
              </div>
              <p className="mt-1 font-mono text-sm font-medium text-[#F8FAFC]">{paste.passwordHint}</p>
            </div>
          )}

          {unlockError && (
            <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-950/20 p-3 text-xs text-rose-300">
              {unlockError}
            </div>
          )}

          <form onSubmit={handleUnlock} className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="unlock-password" className="block text-xs font-semibold text-[#CBD5E1]">
                  Enter Password or Link
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const text = await navigator.clipboard.readText();
                      if (text) setPasswordInput(text.trim());
                    } catch {}
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A78BFA] hover:text-[#F8FAFC]"
                >
                  <Copy className="h-3 w-3" />
                  <span>Paste Clipboard</span>
                </button>
              </div>

              <div className="relative mt-1.5 flex items-center">
                <input
                  id="unlock-password"
                  type={showPasswordText ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Paste password or shortener link..."
                  autoFocus
                  required
                  className="w-full rounded-xl border border-white/[0.12] bg-[#0B0D14] px-4 py-3 pr-10 font-mono text-sm text-[#F8FAFC] focus:border-[#7957FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordText(!showPasswordText)}
                  className="absolute right-3 text-[#8E95B0] hover:text-[#F8FAFC]"
                  title={showPasswordText ? "Hide text" : "Show text"}
                >
                  {showPasswordText ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={unlocking || !passwordInput.trim()}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(121,87,255,0.4)] transition-all hover:bg-[#6442EB] disabled:opacity-50"
            >
              <Unlock className="h-4 w-4" />
              <span>{unlocking ? "Verifying..." : "Unlock & View Paste"}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!paste) return null;

  const lines = paste.content.split("\n");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Burn After Read Alert */}
      {paste.burnAfterRead && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-amber-950/25 p-4 text-xs font-medium text-amber-200">
          <Flame className="h-4 w-4 shrink-0 text-amber-400" />
          <span>
            <strong>Self-Destruct Notice:</strong> This paste was set to burn after reading. It has
            now been deleted from the server and will not be accessible upon refreshing.
          </span>
        </div>
      )}

      {/* Paste Meta Bar */}
      <header className="mb-6 rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#7957FF]/40 bg-[#7957FF]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#C4B5FD] uppercase">
                {paste.syntax}
              </span>

              {paste.hasPassword && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#31C48D]/40 bg-[#31C48D]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#31C48D]">
                  <KeyRound className="h-3 w-3" />
                  <span>Password Protected</span>
                </span>
              )}

              <span className="font-mono text-xs text-[#8E95B0]">ID: {paste.id}</span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {paste.title}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#8E95B0]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span>{new Date(paste.createdAt).toLocaleString()}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-[#31C48D]" />
                <span>{paste.views} views</span>
              </span>

              <span>{lines.length} lines</span>
              <span>{paste.sizeBytes} bytes</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyContent}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#7957FF] px-4 text-xs font-semibold text-white shadow-[0_0_16px_rgba(121,87,255,0.4)] transition-all hover:bg-[#6442EB]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied Content!" : "Copy Text"}</span>
            </button>

            <a
              href={`/api/paste/${paste.id}/raw`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <span>Raw</span>
              <ExternalLink className="h-3 w-3 text-[#A78BFA]" />
            </a>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.txt</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#31C48D]/60 hover:text-[#31C48D]"
            >
              {copiedUrl ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              <span>{copiedUrl ? "Link Copied!" : "Share Link"}</span>
            </button>

            <Link
              href="/paste"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-3.5 text-xs font-medium text-[#8E95B0] hover:text-[#F8FAFC]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Paste</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Detected Download Mirrors Hub (If links found in the paste) */}
      {paste.detectedLinks && paste.detectedLinks.length > 0 && (
        <section
          aria-labelledby="detected-mirrors-heading"
          className="mb-6 rounded-[20px] border border-[#31C48D]/35 bg-[#141824]/95 p-5 shadow-[0_12px_40px_-20px_rgba(49,196,141,0.3)] sm:p-6"
        >
          <div className="flex items-center justify-between pb-3">
            <h2
              id="detected-mirrors-heading"
              className="flex items-center gap-2 font-display text-base font-bold text-[#F8FAFC]"
            >
              <Download className="h-4 w-4 text-[#31C48D]" />
              <span>Detected Download Mirrors ({paste.detectedLinks.length})</span>
            </h2>
            <span className="text-xs text-[#8E95B0]">Auto-parsed from paste content</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {paste.detectedLinks.map((dl, idx) => (
              <div
                key={`${dl.url}-${idx}`}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0D14] p-3"
              >
                <div className="truncate pr-2">
                  <span className="text-xs font-semibold text-[#F8FAFC]">{dl.provider}</span>
                  <p className="truncate font-mono text-[11px] text-[#8E95B0]">{dl.url}</p>
                </div>

                <a
                  href={dl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg bg-[#31C48D] px-3 text-xs font-semibold text-[#0B0D14] transition-all hover:bg-[#28a776]"
                >
                  <span>Open</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Paste Content Box with Line Numbers */}
      <div className="overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#07080E] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#11141F] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#CBD5E1]">
            <Code2 className="h-3.5 w-3.5 text-[#A78BFA]" />
            <span>content ({paste.syntax})</span>
          </div>

          <span className="font-mono text-xs text-[#8E95B0]">{lines.length} lines</span>
        </div>

        <div className="flex overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
          {/* Line Numbers */}
          <div
            aria-hidden="true"
            className="mr-4 select-none border-r border-white/[0.08] pr-3 text-right text-[#525A75]"
          >
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* Code Body */}
          <pre className="flex-1 whitespace-pre font-mono text-[#F8FAFC]">
            <code>{paste.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
