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
      <header className="mb-8 rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#7047FF]/35 bg-[#7047FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Community Support &amp; Corrections</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Contact PES Unity
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Need to flag an expired shortener/mirror, correct creator credits, or share a new mod
          release? Format a report below or reach out to an original team member.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactFormClient postSlugs={posts} />
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              Original Creator Links
            </h2>
            <p className="mt-1 text-xs text-[#8E95B0]">
              Preserved contact links from the original PES Unity team roster.
            </p>
            <ul className="mt-4 space-y-2.5">
              {team.map((member) => (
                <li key={member.name}>
                  <a
                    href={member.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#161624] px-3.5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#7047FF]/60"
                  >
                    <div>
                      <span className="font-semibold">{member.name}</span>
                      <span className="block text-xs text-[#8E95B0]">
                        {member.roles.join(", ")}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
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
