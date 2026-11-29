import { CheckCircle2, ExternalLink, FileCheck2, Shield, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getMigrationReport, getTeamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "About PES Unity & Team",
  description:
    "Learn about the PES Unity Editing Team (founded in 2020), our football gaming creators, and our transparent Blogger-to-Next.js platform migration.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const team = getTeamMembers();
  const report = getMigrationReport();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
        <span className="inline-block rounded-full bg-[#7957FF] px-3 py-1 text-xs font-semibold text-white uppercase">
          Since 2020
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          About PES Unity
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
          Making PES more realistic. Founded in 2020, PES Unity started as an independent football
          gaming modding collective creating stadium servers, kitpacks, gameplay tools, Sider GUIs,
          and broadcast scoreboards—now rebuilt as a modern dark SaaS-grade platform preserving the
          entire archive.
        </p>
      </header>

      <section id="team" aria-labelledby="team-heading" className="mt-12">
        <h2
          id="team-heading"
          className="flex items-center gap-2 font-display text-2xl font-bold text-[#F8FAFC]"
        >
          <Users className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
          <span>PES Unity Editing Team &amp; Contributors</span>
        </h2>
        <p className="mt-1.5 text-sm text-[#8E95B0]">
          Creators and contributors preserved from the original PES Unity team directory.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="saas-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">{member.name}</h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {member.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-white/[0.08] bg-[#1B2030] px-2.5 py-0.5 text-xs font-medium text-[#CBD5E1]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
                {member.contactUrl && (
                  <a
                    href={member.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-white/[0.12] bg-[#1B2030] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#7957FF]"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {report && (
        <section
          aria-labelledby="migration-audit-heading"
          className="mt-12 rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/90 p-6 sm:p-7"
        >
          <h2
            id="migration-audit-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F8FAFC]"
          >
            <FileCheck2 className="h-5 w-5 text-[#31C48D]" aria-hidden="true" />
            <span>
              {report.totalDiscoveredPosts > 0
                ? "Blogger Migration Audit"
                : "Platform Catalog Status"}
            </span>
          </h2>
          <p className="mt-1.5 text-sm text-[#CBD5E1]">
            {report.totalDiscoveredPosts > 0 ? (
              <>
                All public entries from{" "}
                <a
                  href="https://pesunity.blogspot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A78BFA] underline"
                >
                  pesunity.blogspot.com
                </a>{" "}
                were audited, preserved, and mapped with permanent redirects.
              </>
            ) : (
              <>
                PES Unity has launched on a clean, modern Next.js platform starting with our
                official{" "}
                <Link href="/posts/pes-unity-is-back" className="text-[#A78BFA] underline">
                  We Are Back
                </Link>{" "}
                video announcement.
              </>
            )}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#1B2030] p-4">
              <dt className="text-xs font-semibold text-[#8E95B0]">Active Posts</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-[#F8FAFC]">
                {report.uniqueCanonicalPosts}
              </dd>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#1B2030] p-4">
              <dt className="text-xs font-semibold text-[#8E95B0]">Active Categories</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-[#31C48D]">
                {report.normalizedCategories.length}
              </dd>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#1B2030] p-4">
              <dt className="text-xs font-semibold text-[#8E95B0]">Download Links</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-[#A78BFA]">
                {report.totalPreservedDownloadLinks}
              </dd>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#1B2030] p-4">
              <dt className="text-xs font-semibold text-[#8E95B0]">Local Optimized Media</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-[#F8FAFC]">
                {report.downloadedLocalImages}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
              Zero broken internal links or legacy clutter
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-[#31C48D]" aria-hidden="true" />
              Clean Next.js App Router build on Vercel
            </span>
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/downloads"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(121,87,255,0.4)] hover:bg-[#6442EB]"
        >
          Explore All Downloads
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-white/[0.12] bg-[#141824] px-5 text-sm font-semibold text-[#F8FAFC] hover:border-[#7957FF]/60"
        >
          Contact or Report Broken Links
        </Link>
      </div>
    </div>
  );
}
