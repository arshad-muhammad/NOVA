import type { Metadata } from "next";
import TeamPageClient from "./TeamPageClient";
import JsonLd from "@/src/components/JsonLd";

export const metadata: Metadata = {
  title: "Leadership & Organizing Team | NOVA 2026",
  description:
    "Meet the visionary organizers, advisors, and student leaders behind NOVA 2026 from KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus.",
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Leadership & Organizing Team | NOVA 2026",
    description:
      "Meet the visionary organizers, advisors, and student leaders behind NOVA 2026 from KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus.",
    url: "https://nova.spherehive.in/team",
  },
};

export default function TeamPage() {
  return (
    <>
      <JsonLd type="team" />
      <TeamPageClient />
    </>
  );
}
