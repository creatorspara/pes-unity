"use client";

import {
  AlertCircle,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  KeyRound,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PasteExpiry, PasteSyntax } from "@/types/paste";

interface RecentPaste {
  id: string;
  title: string;
  syntax: string;
  shortUrl: string;
  createdAt: string;
}

const SYNTAX_OPTIONS: { value: PasteSyntax; label: string }[] = [
  { value: "text", label: "Plain Text" },
  { value: "markdown", label: "Markdown" },
  { value: "links", label: "Mod Download Mirrors" },
  { value: "lua", label: "Lua (Sider Script)" },
  { value: "ini", label: "INI / Sider Config" },
  { value: "json", label: "JSON" },
  { value: "javascript", label: "JavaScript / TypeScript" },
  { value: "python", label: "Python" },
  { value: "cpp", label: "C++ / C" },
  { value: "sql", label: "SQL" },
  { value: "bash", label: "Bash / Shell" },
];

const EXPIRY_OPTIONS: { value: PasteExpiry; label: string; icon?: string }[] = [
  { value: "never", label: "Never expire" },
  { value: "10m", label: "10 Minutes" },
  { value: "1h", label: "1 Hour" },
  { value: "1d", label: "1 Day" },
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
  { value: "burn", label: "Burn after reading (1 view)" },
];

export function PasteCreatorClient() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [syntax, setSyntax] = useState<PasteSyntax>("text");
  const [expiry, setExpiry] = useState<PasteExpiry>("never");
  const [password, setPassword] = useState("");
  const [passwordHint, setPasswordHint] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [revealPasswordText, setRevealPasswordText] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdPaste, setCreatedPaste] = useState<{ id: string; shortUrl: string; directUrl: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [recentPastes, setRecentPastes] = useState<RecentPaste[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("pes_unity_recent_pastes");
      if (stored) {
        const parsed = JSON.parse(stored);
        queueMicrotask(() => {
          setRecentPastes(parsed);
        });
      }
    } catch {}
  }, []);

  const saveRecentPaste = (item: RecentPaste) => {
    try {
      const updated = [item, ...recentPastes.filter((p) => p.id !== item.id)].slice(0, 10);
      setRecentPastes(updated);
      localStorage.setItem("pes_unity_recent_pastes", JSON.stringify(updated));
    } catch {}
  };

  const clearRecentPastes = () => {
    try {
      localStorage.removeItem("pes_unity_recent_pastes");
      setRecentPastes([]);
    } catch {}
  };

  const handleCreate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!content.trim()) {
      setError("Please enter some text or mod links before creating a paste.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/paste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          content,
          syntax,
          expiry,
          password: showPasswordInput && password.trim() ? password.trim() : undefined,
          passwordHint: showPasswordInput && passwordHint.trim() ? passwordHint.trim() : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create paste");
      }

      setCreatedPaste({
        id: data.id,
        shortUrl: data.shortUrl,
        directUrl: data.directUrl,
      });

      saveRecentPaste({
        id: data.id,
        title: title || "Untitled Paste",
        syntax,
        shortUrl: data.shortUrl,
        createdAt: new Date().toLocaleTimeString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong creating your paste.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = () => {
    if (!createdPaste) return;
    navigator.clipboard.writeText(createdPaste.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setPassword("");
    setPasswordHint("");
    setShowPasswordInput(false);
    setCreatedPaste(null);
    setError(null);
  };

  const lineCount = content ? content.split("\n").length : 0;
  const wordCount = content ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-8 rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/90 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PES Unity Official Paste Service</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Create a New Paste
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
              Share mod download mirrors, Sider configs, archive passwords, and code snippets on our
              dedicated subdomain with optional password encryption and auto-destruct timers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-white/[0.1] bg-[#1B2030] px-3 py-1.5 font-mono text-xs text-[#A78BFA]">
              Subdomain: paste-pesunity.vercel.app
            </span>
          </div>
        </div>
      </div>

      {/* Success Modal / Banner */}
      {createdPaste && (
        <div className="mb-8 rounded-[20px] border border-[#31C48D]/40 bg-[#141824] p-6 shadow-[0_0_40px_rgba(49,196,141,0.2)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#31C48D] uppercase">
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Paste Created Successfully!</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                Your paste is live and ready to share
              </h2>
              <p className="font-mono text-xs text-[#CBD5E1]">ID: {createdPaste.id}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(121,87,255,0.4)] transition-all hover:bg-[#6442EB]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Link Copied!" : "Copy Subdomain Link"}</span>
              </button>

              <Link
                href={`/paste/${createdPaste.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#1B2030] px-4 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#7957FF]/60"
              >
                <span>View Paste</span>
                <ExternalLink className="h-4 w-4 text-[#A78BFA]" />
              </Link>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#141824] px-4 text-sm font-semibold text-[#CBD5E1] hover:text-[#F8FAFC]"
              >
                <Plus className="h-4 w-4" />
                <span>New Paste</span>
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#8E95B0]">Shareable Link:</span>
              <a
                href={createdPaste.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#31C48D] underline hover:text-[#A78BFA]"
              >
                {createdPaste.shortUrl}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Creation Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form onSubmit={handleCreate} className="space-y-6 lg:col-span-8">
          {error && (
            <div className="flex items-center gap-3 rounded-xl border border-rose-500/40 bg-rose-950/20 p-4 text-sm text-rose-200">
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Paste Title */}
          <div>
            <label htmlFor="paste-title" className="block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Paste Title / Description (Optional)
            </label>
            <input
              id="paste-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. PES 2021 Stadium Server V3 Mirrors & Passwords"
              className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#8E95B0] transition-colors focus:border-[#7957FF] focus:outline-none"
              maxLength={120}
            />
          </div>

          {/* Paste Content Editor */}
          <div>
            <div className="flex items-center justify-between pb-2">
              <label htmlFor="paste-content" className="block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                Content / Code / Mod Links <span className="text-[#7957FF]">*</span>
              </label>
              <span className="font-mono text-xs text-[#8E95B0]">
                {lineCount} lines • {wordCount} words • {charCount} chars
              </span>
            </div>
            <textarea
              id="paste-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your mod download mirrors, Sider config, archive passwords, or installation instructions here..."
              rows={18}
              required
              className="w-full rounded-2xl border border-white/[0.1] bg-[#0B0D14] p-4 font-mono text-sm leading-relaxed text-[#F8FAFC] placeholder-[#8E95B0] transition-colors focus:border-[#7957FF] focus:outline-none"
              spellCheck={false}
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setContent(
                    `=== PES Unity Mod Release Package ===\n\nTitle: PES 2021 Next-Gen Adboards Season Update\nCompatibility: PES 2021 / SP Football Life\n\nDownload Mirrors:\nMediaFire: https://www.mediafire.com/file/example-pack.rar\nMEGA: https://mega.nz/file/example-pack\nGoogle Drive: https://drive.google.com/file/d/example\n\nArchive Password: PESUNITY2026\n\nInstallation:\n1. Extract RAR archive using WinRAR or 7-Zip.\n2. Copy the livecpk folder into your Sider directory.\n3. Add cpk.root = ".\\livecpk\\Adboards" to sider.ini.\n4. Save and run sider.exe.`
                  );
                  setSyntax("links");
                  setTitle("PES 2021 Next-Gen Adboards Season Update");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#141824] px-3 py-1.5 text-xs font-medium text-[#A78BFA] hover:border-[#7957FF]/40 hover:text-[#F8FAFC]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Load Mod Template</span>
              </button>

              <button
                type="button"
                onClick={() => setContent("")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#141824] px-3 py-1.5 text-xs font-medium text-[#8E95B0] hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#7957FF] px-7 text-sm font-semibold text-white shadow-[0_0_24px_rgba(121,87,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#6442EB] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{loading ? "Publishing..." : "Publish Paste"}</span>
            </button>
          </div>
        </form>

        {/* Sidebar Controls & Settings */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F8FAFC]">
              <Code2 className="h-4 w-4 text-[#A78BFA]" />
              <span>Paste Settings</span>
            </h2>

            {/* Syntax Selection */}
            <div className="mt-4">
              <label htmlFor="paste-syntax" className="block text-xs font-semibold text-[#CBD5E1]">
                Format / Syntax
              </label>
              <select
                id="paste-syntax"
                value={syntax}
                onChange={(e) => setSyntax(e.target.value as PasteSyntax)}
                className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0D14] px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] focus:border-[#7957FF] focus:outline-none"
              >
                {SYNTAX_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Expiration Selection */}
            <div className="mt-4">
              <label htmlFor="paste-expiry" className="block text-xs font-semibold text-[#CBD5E1]">
                Expiration Timer
              </label>
              <select
                id="paste-expiry"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value as PasteExpiry)}
                className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B0D14] px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] focus:border-[#7957FF] focus:outline-none"
              >
                {EXPIRY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {expiry === "burn" && (
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#F59E0B]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Paste will self-destruct after the first view!</span>
                </p>
              )}
            </div>

            {/* Password / Shortener URL Lock */}
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <label className="flex cursor-pointer items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#CBD5E1]">
                  <KeyRound className="h-3.5 w-3.5 text-[#31C48D]" />
                  <span>Lock with Password / Link</span>
                </span>
                <input
                  type="checkbox"
                  checked={showPasswordInput}
                  onChange={(e) => setShowPasswordInput(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#7957FF]"
                />
              </label>

              {showPasswordInput && (
                <div className="mt-3 space-y-3 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-3.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="paste-lock-key" className="block text-[11px] font-semibold text-[#CBD5E1]">
                        Unlock Key (URL or Password)
                      </label>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const text = await navigator.clipboard.readText();
                            if (text) setPassword(text.trim());
                          } catch {}
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#A78BFA] hover:text-[#F8FAFC]"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Paste Clipboard</span>
                      </button>
                    </div>

                    <div className="relative mt-1.5 flex items-center">
                      <input
                        id="paste-lock-key"
                        type={revealPasswordText ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="e.g. https://short.link/xyz or PES2026"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#141824] px-3.5 py-2 pr-9 font-mono text-xs text-[#F8FAFC] placeholder-[#8E95B0] focus:border-[#31C48D] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setRevealPasswordText(!revealPasswordText)}
                        className="absolute right-2.5 text-[#8E95B0] hover:text-[#F8FAFC]"
                        title={revealPasswordText ? "Hide text" : "Show text"}
                      >
                        {revealPasswordText ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#8E95B0]">
                      Tip: Paste your <strong>1st URL shortener link</strong> here. Visitors will need to enter this link to unlock the download mirrors!
                    </p>
                  </div>

                  <div>
                    <label htmlFor="paste-hint" className="block text-[11px] font-semibold text-[#CBD5E1]">
                      Instructions / Hint for Visitors (Optional)
                    </label>
                    <input
                      id="paste-hint"
                      type="text"
                      value={passwordHint}
                      onChange={(e) => setPasswordHint(e.target.value)}
                      placeholder="e.g. Enter the link from Step 1 to unlock"
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#141824] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#8E95B0] focus:border-[#7957FF] focus:outline-none"
                      maxLength={120}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Subdomain Features Info Card */}
          <div className="rounded-[20px] border border-[#7957FF]/30 bg-[#141824]/60 p-5">
            <h3 className="font-display text-sm font-bold text-[#F8FAFC]">
              Subdomain Access Included
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#CBD5E1]">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 text-[#31C48D]" />
                <span>
                  Accessible directly via <strong>paste-pesunity.vercel.app</strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 text-[#31C48D]" />
                <span>Automatic detection of MediaFire, Mega, and Google Drive mirrors</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 text-[#31C48D]" />
                <span>Raw output endpoint at <strong>/raw/[id]</strong> for scripts &amp; tools</span>
              </li>
            </ul>
          </div>

          {/* Recent Pastes */}
          {recentPastes.length > 0 && (
            <div className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-5">
              <div className="flex items-center justify-between pb-3">
                <h3 className="font-display text-sm font-bold text-[#F8FAFC]">
                  Your Recent Pastes
                </h3>
                <button
                  type="button"
                  onClick={clearRecentPastes}
                  className="text-[11px] text-[#8E95B0] hover:text-rose-400"
                >
                  Clear
                </button>
              </div>

              <ul className="space-y-2.5">
                {recentPastes.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/paste/${p.id}`}
                      className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0B0D14] p-2.5 transition-colors hover:border-[#7957FF]/50"
                    >
                      <div className="truncate pr-2">
                        <p className="truncate text-xs font-semibold text-[#F8FAFC] group-hover:text-[#A78BFA]">
                          {p.title}
                        </p>
                        <span className="font-mono text-[10px] text-[#8E95B0]">
                          {p.id} • {p.createdAt}
                        </span>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-[#8E95B0] group-hover:text-[#A78BFA]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
