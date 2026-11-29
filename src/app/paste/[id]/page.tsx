import type { Metadata } from "next";
import { getPaste } from "@/lib/paste-store";
import { PasteViewClient } from "./PasteViewClient";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ password?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getPaste(id, { incrementView: false });

  if (!result.paste) {
    return {
      title: "Paste Not Found — PES Unity Pastes",
      description: "This paste may have expired or was burned after reading.",
    };
  }

  const title = result.requiresPassword ? "Password Protected Paste" : result.paste.title;

  return {
    title: `${title} — PES Unity Pastes`,
    description: `View paste on PES Unity (${result.paste.syntax} format, ${result.paste.views} views).`,
    alternates: {
      canonical: `/paste/${id}`,
    },
  };
}

export default async function PasteDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { password } = await searchParams;

  const result = await getPaste(id, { rawPassword: password });

  return (
    <PasteViewClient
      id={id}
      initialPaste={result.paste}
      initialRequiresPassword={result.requiresPassword}
      isExpired={result.isExpired}
    />
  );
}
