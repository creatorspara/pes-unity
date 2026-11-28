"use client";

import { Check, Copy, Send } from "lucide-react";
import { useState } from "react";

interface ContactFormClientProps {
  postSlugs: Array<{ slug: string; title: string }>;
}

export function ContactFormClient({ postSlugs }: ContactFormClientProps) {
  const [topic, setTopic] = useState("broken-link");
  const [release, setRelease] = useState(postSlugs[0]?.slug ?? "");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState(false);

  const selectedPost = postSlugs.find((p) => p.slug === release);

  const formattedPayload = [
    `Topic: ${topic}`,
    selectedPost ? `Release: ${selectedPost.title} (/posts/${selectedPost.slug})` : "Release: General",
    `From: ${name.trim() || "Community Member"}`,
    `Details:\n${message.trim()}`,
  ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || message.trim().length < 10) {
      setError("Please describe your mod submission, mirror update, or broken link (at least 10 characters).");
      return;
    }
    setError("");
    setPrepared(true);
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(formattedPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[10px] border border-[#232732] bg-[#111318] p-5 sm:p-6"
      noValidate
    >
      <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">
        Prepare a Mod Submission or Link Report
      </h2>
      <p className="mt-1 text-sm text-[#B2B8C4]">
        Generate a formatted report to send to the PES Unity team or share in community threads.
      </p>

      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#B2B8C4]">
              Inquiry Type
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
            >
              <option value="broken-link">Broken Download / Shortener Report</option>
              <option value="mod-submission">Submit a PES / eFootball Mod</option>
              <option value="credits-correction">Credits or Compatibility Correction</option>
              <option value="general">General Feedback</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-release" className="block text-xs font-semibold text-[#B2B8C4]">
              Related Release (Optional)
            </label>
            <select
              id="contact-release"
              value={release}
              onChange={(e) => setRelease(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
            >
              <option value="">General / Not tied to a release</option>
              {postSlugs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#B2B8C4]">
            Your Handle / Modder Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., PESModder2026"
            className="mt-1.5 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-[#B2B8C4]">
            Details (Mirror URL, Version, or Error Description)
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe which link needs updating or provide mod details, compatibility, and credits..."
            className="mt-1.5 w-full rounded-md border border-[#232732] bg-[#090A0C] p-3 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
          />
          {error && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#F87171]">
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#D9232E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C26]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Format Report</span>
        </button>
      </div>

      {prepared && (
        <div className="mt-6 rounded-lg border border-[#323846] bg-[#171A21] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#22C55E]">
              Report ready — copy and attach when contacting a PES Unity creator below
            </span>
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#323846] bg-[#090A0C] px-3 py-1 text-xs font-semibold text-[#F4F5F7]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Copied" : "Copy Report"}</span>
            </button>
          </div>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded bg-[#090A0C] p-3 font-mono text-xs text-[#B2B8C4]">
            {formattedPayload}
          </pre>
        </div>
      )}
    </form>
  );
}
