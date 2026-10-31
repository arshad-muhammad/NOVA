import React from "react";

interface JsonLdProps {
  type?: "main" | "team" | "track" | "contact";
  trackId?: string;
  trackTitle?: string;
  trackDescription?: string;
  orgName?: string;
}

export default function JsonLd({ type = "main", trackId, trackTitle, trackDescription, orgName }: JsonLdProps) {
  const baseUrl = "https://nova.spherehive.in";

  // Organization Schema
  const organizerSphereHive = {
    "@type": "Organization",
    "name": "KVGCE Sphere Hive",
    "url": "https://spherehive.in",
    "logo": `${baseUrl}/logo.png`,
    "sameAs": ["https://spherehive.in"],
    "email": "spherehive@kvgce.ac.in"
  };

  const organizerMTC = {
    "@type": "Organization",
    "name": "Microsoft Tech Club, BITS Pilani Dubai Campus",
    "url": "https://www.bits-pilani.ac.ae/dubai/",
    "sameAs": ["https://www.bits-pilani.ac.ae/dubai/"],
    "email": "microsofttechclub@dubai.bits-pilani.ac.in"
  };

  // Contact Page Schema
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact NOVA 2026 Organizing Team",
    "description": "Get in touch with KVGCE Sphere Hive and Microsoft Tech Club co-organizers for NOVA 2026 hackathon, roadshows, and sponsorships.",
    "url": `${baseUrl}/contact`,
    "mainEntity": {
      "@type": "Organization",
      "name": "NOVA Program Committee",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "email": "spherehive@kvgce.ac.in",
          "contactType": "KVGCE Sphere Hive Support",
          "availableLanguage": ["English"]
        },
        {
          "@type": "ContactPoint",
          "email": "microsofttechclub@dubai.bits-pilani.ac.in",
          "contactType": "Microsoft Tech Club BITS Dubai Support",
          "availableLanguage": ["English"]
        }
      ]
    }
  };

  // Main Event Schema
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Hackathon",
    "name": "NOVA - Invent the Infinite | International Innovation Program & Hackathon",
    "description": "NOVA is an international innovation program and 24-hour hybrid hackathon organized by KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus. Features online innovation challenges, multi-college roadshows across India, and a Grand Finale in Dubai.",
    "startDate": "2026-08-01T00:00:00+05:30",
    "endDate": "2026-11-15T23:59:59+04:00",
    "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "location": [
      {
        "@type": "Place",
        "name": "BITS Pilani Dubai Campus",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Dubai International Academic City",
          "addressLocality": "Dubai",
          "addressCountry": "AE"
        }
      },
      {
        "@type": "VirtualLocation",
        "url": baseUrl
      }
    ],
    "image": [
      `${baseUrl}/og-image.jpg`
    ],
    "organizer": [organizerSphereHive, organizerMTC],
    "offers": {
      "@type": "Offer",
      "url": baseUrl,
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-08-01T00:00:00+05:30"
    },
    "performer": [organizerSphereHive, organizerMTC]
  };

  // FAQ Schema for main page
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is NOVA Hackathon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NOVA is a premier international innovation program and hybrid hackathon organized by KVGCE Sphere Hive and the Microsoft Tech Club, BITS Pilani Dubai Campus, culminating in an international grand finale in Dubai."
        }
      },
      {
        "@type": "Question",
        "name": "Who can participate in NOVA?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Students, developers, designers, AI enthusiasts, and tech creators from all universities globally are eligible to participate."
        }
      },
      {
        "@type": "Question",
        "name": "Where and when is the Grand Finale held?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The NOVA Grand Finale is hosted on-ground at BITS Pilani Dubai Campus in Dubai International Academic City on November 12 & 13, 2026."
        }
      },
      {
        "@type": "Question",
        "name": "What are the participation tracks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NOVA features three qualifying tracks: Track A (IIT Hackathon Series), Track B (College Hackathon Series), and Track C (Global Online Submission Route via Unstop)."
        }
      }
    ]
  };

  // Breadcrumb Schema
  let breadcrumbsList: { name: string; item: string }[] = [{ name: "Home", item: baseUrl }];

  if (type === "team") {
    breadcrumbsList.push({ name: orgName ? `Team - ${orgName}` : "Leadership Team", item: `${baseUrl}/team${orgName ? `/${orgName.toLowerCase()}` : ""}` });
  } else if (type === "track" && trackId) {
    breadcrumbsList.push({ name: `Track ${trackId.toUpperCase()} - ${trackTitle || ''}`, item: `${baseUrl}/tracks/${trackId}` });
  } else if (type === "contact") {
    breadcrumbsList.push({ name: "Contact Us", item: `${baseUrl}/contact` });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbsList.map((crumb, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": crumb.name,
      "item": crumb.item
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {type === "main" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {type === "contact" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
        />
      )}
    </>
  );
}
