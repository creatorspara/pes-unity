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
      <header className="border-b border-[#232732] pb-6">
        <span className="inline-block rounded bg-[#D9232E] px-2.5 py-0.5 text-xs font-bold text-white uppercase">
          Since 2020
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          About PES Unity
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#B2B8C4]">
          Making PES more realistic. Founded in 2020, PES Unity started as an independent football
          gaming modding collective creating stadium servers, kitpacks, gameplay tools, Sider GUIs,
          and broadcast scoreboards—and today preserves the complete catalog on a fast, modern
          platform.
        </p>
      </header>

      {/* Team Members preserved from /p/team-members.html */}
      <section id="team" aria-labelledby="team-heading" className="mt-10">
        <h2
          id="team-heading"
          className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F5F7]"
        >
          <Users className="h-5 w-5 text-[#D9232E]" aria-hidden="true" />
          <span>PES Unity Editing Team &amp; Contributors</span>
        </h2>
        <p className="mt-1.5 text-sm text-[#B2B8C4]">
          Creators and contributors preserved from the original PES Unity team directory.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-lg border border-[#232732] bg-[#111318] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F4F5F7]">{member.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {member.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded border border-[#232732] bg-[#171A21] px-2 py-0.5 text-xs font-medium text-[#B2B8C4]"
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
                    className="inline-flex items-center gap-1 rounded border border-[#323846] bg-[#171A21] px-2.5 py-1 text-xs font-semibold text-[#F4F5F7] hover:border-[#D9232E]"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Migration Verification Transparency */}
      {report && (
        <section
          aria-labelledby="migration-audit-heading"
          className="mt-12 rounded-[10px] border border-[#323846] bg-[#111318] p-6"
        >
          <h2
            id="migration-audit-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F5F7]"
          >
            <FileCheck2 className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <span>Blogger Migration Status</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#B2B8C4]">
            All public entries from{" "}
            <a
              href="https://pesunity.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F87171] underline"
            >
              pesunity.blogspot.com
            </a>{" "}
            were audited, preserved, and mapped with permanent redirects so legacy links resolve
            without dead ends.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-[#232732] bg-[#171A21] p-4">
              <dt className="text-xs font-semibold text-[#848C9C]">Posts Discovered</dt>
              <dd className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                {report.totalDiscoveredPosts}
              </dd>
            </div>
            <div className="rounded-lg border border-[#232732] bg-[#171A21] p-4">
              <dt className="text-xs font-semibold text-[#848C9C]">Imported Posts</dt>
              <dd className="mt-1 font-display text-3xl font-extrabold text-[#22C55E]">
                {report.successfullyImportedPosts}
              </dd>
            </div>
            <div className="rounded-lg border border-[#232732] bg-[#171A21] p-4">
              <dt className="text-xs font-semibold text-[#848C9C]">Preserved Links</dt>
              <dd className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                {report.totalPreservedDownloadLinks}
              </dd>
            </div>
            <div className="rounded-lg border border-[#232732] bg-[#171A21] p-4">
              <dt className="text-xs font-semibold text-[#848C9C]">Local Optimized Media</dt>
              <dd className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                {report.downloadedLocalImages}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#B2B8C4]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              Original Blogger URLs redirected (308 Permanent)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              {report.filteredSpamComments} automated spam comments excluded
            </span>
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/posts"
          className="inline-flex min-h-[42px] items-center rounded-md bg-[#D9232E] px-5 text-sm font-semibold text-white hover:bg-[#B91C26]"
        >
          Browse All Releases
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[42px] items-center rounded-md border border-[#323846] bg-[#171A21] px-5 text-sm font-semibold text-[#F4F5F7] hover:border-[#D9232E]"
        >
          Contact or Report Broken Links
        </Link>
      </div>
    </div>
  );
}
