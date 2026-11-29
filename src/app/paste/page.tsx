import type { Metadata } from "next";
import { PasteCreatorClient } from "./PasteCreatorClient";

export const metadata: Metadata = {
  title: "PES Unity Pastes — Mod Mirrors, Passwords & Sider Scripts",
  description:
    "Share football mod download links, archive passwords, and Sider configs with optional password protection, expiration timers, and syntax highlighting.",
  alternates: {
    canonical: "/paste",
  },
};

export default function PastePage() {
  return <PasteCreatorClient />;
}
