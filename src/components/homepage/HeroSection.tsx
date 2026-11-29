import { ArrowRight, BookOpen, Download, ShieldCheck } from "lucide-react";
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
      className="relative overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#141824] shadow-[0_24px_80px_-24px_rgba(121,87,255,0.4)]"
    >
      {/* Football Gaming Stadium Background Artwork */}
      <Image
        src="/images/hero-stadium.webp"
        alt="Night match stadium illuminated with Unity Violet floodlights and Pitch Green turf"
        fill
        priority
        sizes="(max-width: 1280px) 100vw, 1280px"
        className="object-cover object-center opacity-55"
      />

      {/* Dark Vignette & Brand Kit Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D14] via-[#0B0D14]/88 to-[#0B0D14]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[#7957FF]/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-24 h-72 w-72 rounded-full bg-[#31C48D]/18 blur-[95px]"
      />

      {/* Brand Kit Diagonal Graphic Slash Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-6 hidden h-28 w-3 -skew-x-24 bg-[#7957FF]/80 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-11 hidden h-16 w-1.5 -skew-x-24 bg-[#31C48D]/85 sm:block"
      />

      <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#7957FF] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-white uppercase shadow-[0_0_16px_rgba(121,87,255,0.5)]">
              EST. 2020
            </span>
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#CBD5E1] uppercase">
              / A PREMIER PES MODDING PLATFORM
            </span>
          </div>

          <h1
            id="hero-headline"
            className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.04]"
          >
            YOUR FOOTBALL.
            <br />
            YOUR GAME.{" "}
            <span className="bg-gradient-to-r from-[#7957FF] via-[#A78BFA] to-[#31C48D] bg-clip-text text-transparent">
              YOUR EXPERIENCE.
            </span>
          </h1>

          <p className="mt-4 font-mono text-xs font-semibold tracking-[0.18em] uppercase sm:text-sm">
            <span className="text-[#F8FAFC]">YOUR FOOTBALL.</span>{" "}
            <span className="text-[#31C48D]">YOUR RULES.</span>{" "}
            <span className="hidden text-[#8E95B0] sm:inline">—</span>{" "}
            <span className="block text-[#31C48D] sm:inline">
              BUILT BY MODDERS, FOR FOOTBALL FANS.
            </span>
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Discover verified stadium packs, Sider tools, kitpacks, facepacks, broadcast
            scoreboards, and step-by-step modding guides—fully preserved with original links.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/downloads"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#7957FF] px-6 text-sm font-semibold text-white shadow-[0_0_28px_rgba(121,87,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#6442EB] hover:shadow-[0_0_36px_rgba(121,87,255,0.65)]"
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
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.14] bg-[#141824]/85 px-6 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#31C48D]/70 hover:bg-[#1B2030]"
            >
              <BookOpen className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
              <span>Browse Tutorials</span>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/[0.1] pt-6 text-xs font-medium text-[#CBD5E1] sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
              <span>
                <strong className="text-[#F8FAFC]">{totalReleases}</strong>{" "}
                {totalReleases === 1 ? "Active Post" : "Unique Releases"}
              </span>
            </span>
            {totalDownloads > 0 ? (
              <>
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
              </>
            ) : (
              <>
                <span className="hidden text-white/20 sm:inline" aria-hidden="true">
                  •
                </span>
                <Link
                  href="/posts/pes-unity-is-back"
                  className="font-semibold text-[#C4B5FD] transition-colors hover:text-[#31C48D]"
                >
                  New Video Announcement Live Now →
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
