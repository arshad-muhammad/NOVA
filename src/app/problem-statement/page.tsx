import type { Metadata } from "next";
import ProblemStatementClient from "./ProblemStatementClient";

export const metadata: Metadata = {
  title: "Hackathon Problem Statements Reveal Portal",
  description:
    "Official problem statement reveal and team allocation portal for NOVA 2026. Authenticate participant badge, review challenge specifications, and lock in your hackathon problem statement.",
  openGraph: {
    title: "NOVA 2026 · Problem Statement Reveal Portal",
    description: "Official problem statement allocation terminal for NOVA 2026 International Hackathon.",
    type: "website",
  },
};

export default function ProblemStatementPage() {
  return <ProblemStatementClient />;
}
