import { ExternalLink, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ContactFormClient } from "@/components/shared/ContactFormClient";
import { getAllPosts, getTeamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & Broken Link Reports",
  description:
    "Submit a mod update, report an expired download mirror, or reach the PES Unity editing team.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const posts = getAllPosts().map((p) => ({ slug: p.slug, title: p.title }));
  const team = getTeamMembers().filter((m) => Boolean(m.contactUrl));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-[#232732] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F87171]">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Community Support &amp; Corrections</span>
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          Contact PES Unity
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
          Need to flag an expired shortener/mirror, correct creator credits, or share a new mod
          release? Format a report below or reach out to an original team member.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactFormClient postSlugs={posts} />
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-[10px] border border-[#232732] bg-[#111318] p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#F4F5F7]">
              Original Creator Links
            </h2>
            <p className="mt-1 text-xs text-[#848C9C]">
              Preserved contact links from the original PES Unity team roster.
            </p>
            <ul className="mt-4 space-y-2.5">
              {team.map((member) => (
                <li key={member.name}>
                  <a
                    href={member.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#232732] bg-[#171A21] px-3.5 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#D9232E]"
                  >
                    <div>
                      <span className="font-semibold">{member.name}</span>
                      <span className="block text-xs text-[#848C9C]">
                        {member.roles.join(", ")}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#F87171]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
