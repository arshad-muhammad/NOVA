import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tracksInfo } from "@/src/constants/tracks";
import JsonLd from "@/src/components/JsonLd";
import TrackPageClient from "./TrackPageClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [{ id: "a" }, { id: "b" }, { id: "c" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const trackId = resolvedParams.id.toLowerCase();
  const track = tracksInfo[trackId as keyof typeof tracksInfo];

  if (!track) {
    return {
      title: "Track Not Found",
    };
  }

  return {
    title: `${track.label}: ${track.title} | NOVA 2026`,
    description: track.description,
    keywords: [
      `NOVA ${track.label}`,
      track.title,
      "NOVA Hackathon Track",
      "Dubai Hackathon Qualifier",
      "Innovation Sprint",
    ],
    alternates: {
      canonical: `/tracks/${trackId}`,
    },
    openGraph: {
      title: `${track.label}: ${track.title} | NOVA 2026`,
      description: track.description,
      url: `https://nova.spherehive.in/tracks/${trackId}`,
    },
  };
}

export default async function TrackPage({ params }: PageProps) {
  const resolvedParams = await params;
  const trackId = resolvedParams.id.toLowerCase();
  const track = tracksInfo[trackId as keyof typeof tracksInfo];

  if (!track) {
    notFound();
  }

  return (
    <>
      <JsonLd type="track" trackId={trackId} trackTitle={track.title} trackDescription={track.description} />
      <TrackPageClient
        trackId={trackId}
        label={track.label}
        title={track.title}
        description={track.description}
        initialEvents={track.events}
      />
    </>
  );
}
