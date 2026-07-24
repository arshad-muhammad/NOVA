import type { Metadata } from "next";
import TeamPageClient from "../TeamPageClient";
import { notFound } from "next/navigation";
import JsonLd from "@/src/components/JsonLd";

interface PageProps {
  params: Promise<{ org: string }>;
}

export async function generateStaticParams() {
  return [{ org: "sh" }, { org: "mtc" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { org } = await params;
  const isSH = org === "sh";
  const orgTitle = isSH
    ? "KVGCE Sphere Hive Team | NOVA 2026"
    : "Microsoft Tech Club, BITS Pilani Dubai Campus Team | NOVA 2026";
  const orgDesc = isSH
    ? "Meet the KVGCE Sphere Hive team leading innovation, roadshows, and technical design for NOVA 2026."
    : "Meet the Microsoft Tech Club team at BITS Pilani Dubai Campus hosting the NOVA 2026 Grand Finale.";

  return {
    title: orgTitle,
    description: orgDesc,
    alternates: {
      canonical: `/team/${org}`,
    },
    openGraph: {
      title: orgTitle,
      description: orgDesc,
      url: `https://nova.spherehive.in/team/${org}`,
    },
  };
}

export default async function OrgTeamPage({ params }: PageProps) {
  const { org } = await params;

  if (org !== "sh" && org !== "mtc") {
    notFound();
  }

  const orgName = org === "sh" ? "KVGCE Sphere Hive" : "Microsoft Tech Club BPDC";

  return (
    <>
      <JsonLd type="team" orgName={orgName} />
      <TeamPageClient org={org} />
    </>
  );
}
