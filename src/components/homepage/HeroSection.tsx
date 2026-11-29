import { ArrowRight, BookOpen, Download, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  totalReleases: number;
  totalDownloads: number;
  totalLinks: number;
}

export function HeroSection({
  totalReleases,
  totalDownloads,
  totalLinks,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#10101A] shadow-[0_24px_80px_-24px_rgba(112,71,255,0.35)]"
    >
      {/* Football Gaming Stadium Background Artwork */}
      <Image
        src="/images/hero-stadium.webp"
        alt="Night match stadium tunnel illuminated with violet ambient floodlights"
        fill
        priority
        sizes="(max-width: 1280px) 100vw, 1280px"
        className="object-cover object-center opacity-50"
      />

      {/* Ambient Violet Glows & Dark Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090910] via-[#090910]/85 to-[#090910]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[#7047FF]/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#7047FF]/20 blur-[90px]"
      />

      <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7047FF]/40 bg-[#7047FF]/15 px-3.5 py-1.5 text-xs font-semibold text-[#C4B5FD] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Independent PES &amp; eFootball Mod Platform</span>
          </div>

          <h1
            id="hero-headline"
            className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.05]"
          >
            YOUR FOOTBALL.
            <br />
            YOUR GAME.{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] to-[#7047FF] bg-clip-text text-transparent">
              YOUR EXPERIENCE.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Making PES more realistic since 2020. Discover verified stadium packs, Sider tools,
            kitpacks, facepacks, broadcast scoreboards, and step-by-step modding guides—fully
            preserved with original links.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/downloads"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#7047FF] px-6 text-sm font-semibold text-white shadow-[0_0_28px_rgba(112,71,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#5B33E6] hover:shadow-[0_0_36px_rgba(112,71,255,0.65)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Explore Downloads</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/tutorials"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.14] bg-[#10101A]/85 px-6 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#7047FF]/60 hover:bg-[#161624]"
            >
              <BookOpen className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              <span>Browse Tutorials</span>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/[0.1] pt-6 text-xs font-medium text-[#CBD5E1] sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              <span>
                <strong className="text-[#F8FAFC]">{totalReleases}</strong> Unique Releases
              </span>
            </span>
            <span className="hidden text-white/20 sm:inline" aria-hidden="true">
              •
            </span>
            <span>
              <strong className="text-[#F8FAFC]">{totalDownloads}</strong> Downloadable Packs
            </span>
            <span className="hidden text-white/20 sm:inline" aria-hidden="true">
              •
            </span>
            <span>
              <strong className="text-[#F8FAFC]">{totalLinks}</strong> Preserved Original Links
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
