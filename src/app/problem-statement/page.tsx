import type { Metadata } from "next";
import ProblemStatementClient from "./ProblemStatementClient";

export const metadata: Metadata = {
  title: "Problem Statements | NOVA 2026",
  description:
    "Official problem statement reveal and team allocation portal for NOVA 2026 International Innovation Program & Dubai Hackathon. Inspect technical briefs, review evaluation criteria, and lock in your challenge selection.",
  alternates: {
    canonical: "/problem-statement",
  },
  openGraph: {
    title: "Problem Statements | NOVA 2026",
    description:
      "Official problem statement allocation terminal for NOVA 2026 International Hackathon.",
    url: "https://nova.spherehive.in/problem-statement",
    type: "website",
  },
};

export default function ProblemStatementPage() {
  return <ProblemStatementClient />;
}
