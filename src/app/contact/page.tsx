import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";
import JsonLd from "@/src/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us | NOVA 2026",
  description:
    "Get in touch with the NOVA 2026 organizing team from KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus. Have inquiries about qualifiers, sponsorships, or the Dubai finale?",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | NOVA 2026",
    description:
      "Get in touch with the NOVA 2026 organizing team from KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus.",
    url: "https://nova.spherehive.in/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd type="contact" />
      <ContactPageClient />
    </>
  );
}
