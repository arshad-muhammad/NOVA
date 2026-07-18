import TeamPageClient from "../TeamPageClient";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ org: string }>;
}

export async function generateStaticParams() {
  return [
    { org: "sh" },
    { org: "mtc" },
  ];
}

export default async function OrgTeamPage({ params }: PageProps) {
  const { org } = await params;

  // Validate the organization route parameter
  if (org !== "sh" && org !== "mtc") {
    notFound();
  }

  return <TeamPageClient org={org} />;
}
