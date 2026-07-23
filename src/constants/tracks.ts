export interface TrackEvent {
  id: string;
  title: string;
  institution: string;
  date: string;
  link: string;
  status: "active" | "locked";
  details: string[];
}

export interface TrackInfo {
  label: string;
  title: string;
  description: string;
  events: TrackEvent[];
}

export const tracksData = [
  {
    letter: "A",
    label: "Track A",
    title: "IIT Hackathon Series",
    description:
      "Hosted across 3 IITs, one per month (August, September, October). Each event follows a common flow: problem statement, registration, event date, and on-ground competition.",
    pills: ["Aug: HACKNOVA at IIT Tirupati (Locked)"],
  },
  {
    letter: "B",
    label: "Track B",
    title: "College Hackathon Series (Non-IIT)",
    description:
      "Hosted across 3 colleges other than IITs, one per month (August, September, October). Follows the same flow as Track A: problem statement, registration, event date, and on-ground competition.",
    pills: ["Aug: HACK[AI]THON 2.0 at VTU Belagavi (Locked)"],
  },
  {
    letter: "C",
    label: "Track C",
    title: "Global Online Submission Route",
    description:
      "Built for participants from anywhere in the world. Problem statements announced on the website. They can submit the solution in required format and selected teams will participate in the finals at BITS pilani Dubai.",
    pills: ["Register via HackerEarth / Unstop"],
  },
];

export const tracksInfo: Record<string, TrackInfo> = {
  "a": {
    label: "Track A",
    title: "IIT Hackathon Series",
    description: "Hosted across 3 IITs, one per month (August, September, October). Each event follows a common flow: problem statement, registration, event date, and on-ground competition.",
    events: [
      {
        id: "a-event-1",
        title: "HackNova",
        institution: "IIT Tirupati",
        date: "29 & 30 April 2026",
        link: "https://hacknova.spherehive.in",
        status: "active",
        details: [
          "On-ground hackathon qualifiers.",
          "Hosted at IIT Tirupati Campus.",
          "Winning teams directly qualify for the Dubai Grand Finale."
        ]
      },
      {
        id: "a-event-2",
        title: "IIT Qualifier 02",
        institution: "IIT Partner Campus",
        date: "September 2026",
        link: "",
        status: "locked",
        details: [
          "Yet to reveal details.",
          "Venue and dates announced soon."
        ]
      },
      {
        id: "a-event-3",
        title: "IIT Qualifier 03",
        institution: "IIT Partner Campus",
        date: "October 2026",
        link: "",
        status: "locked",
        details: [
          "Yet to reveal details.",
          "Venue and dates announced soon."
        ]
      }
    ]
  },
  "b": {
    label: "Track B",
    title: "College Hackathon Series (Non-IIT)",
    description: "Hosted across 3 colleges other than IITs, one per month (August, September, October). Follows the same flow as Track A: problem statement, registration, event date, and on-ground competition.",
    events: [
      {
        id: "b-event-1",
        title: "Hack[AI]Thon 2.0",
        institution: "VTU Belagavi",
        date: "8 & 9 April 2026",
        link: "https://hackaithon.spherehive.in",
        status: "active",
        details: [
          "AI Build Sprint and qualifiers.",
          "Hosted at VTU Belagavi Campus.",
          "Winning teams directly qualify for the Dubai Grand Finale."
        ]
      },
      {
        id: "b-event-2",
        title: "College Qualifier 02",
        institution: "Partner Campus",
        date: "September 2026",
        link: "",
        status: "locked",
        details: [
          "Yet to reveal details.",
          "Venue and dates announced soon."
        ]
      },
      {
        id: "b-event-3",
        title: "College Qualifier 03",
        institution: "Partner Campus",
        date: "October 2026",
        link: "",
        status: "locked",
        details: [
          "Yet to reveal details.",
          "Venue and dates announced soon."
        ]
      }
    ]
  },
  "c": {
    label: "Track C",
    title: "Global Online Submission Route",
    description: "Built for participants from anywhere in the world. Problem statements announced on the website. They can submit the solution in required format and selected teams will participate in the finals at BITS pilani Dubai.",
    events: [
      {
        id: "c-event-1",
        title: "Global Online Submission",
        institution: "Unstop",
        date: "August - October 2026",
        link: "https://unstop.com/p/nova-hackathon-birla-institute-of-technology-science-bits-dubai-campus-1724238",
        status: "active",
        details: [
          "Submit your pitch deck and demo video online via Unstop.",
          "Register on Unstop to submit your project idea.",
          "Core Themes: AI in Humanity, Space & DeepTech, and Open Innovation."
        ]
      }
    ]
  }
};
