export interface TeamMember {
  id: string;
  name: string;
  role: string;
  org: "sh" | "mtc";
  orgName: string;
  memberId: string;
  status: "ACTIVE" | "CORE" | "LEAD" | "OFFICER";
  securityLevel: string;
  tagline: string;
  joined: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "arshad-muhammad",
    name: "Arshad Muhammad",
    role: "Tech Lead & Web Developer",
    org: "sh",
    orgName: "KVGCE Sphere Hive",
    memberId: "NOVA-SH-001",
    status: "LEAD",
    securityLevel: "LEVEL 5 (SYSOP)",
    tagline: "ROOT LAYER // EXECUTION PROTOCOL",
    joined: "AUG 2026",
  },
  {
    id: "kavya-hegde",
    name: "Kavya Hegde",
    role: "Lead Organizer & Outreach",
    org: "sh",
    orgName: "KVGCE Sphere Hive",
    memberId: "NOVA-SH-002",
    status: "LEAD",
    securityLevel: "LEVEL 5",
    tagline: "ORCHESTRATION // SYSTEM INTEGRITY",
    joined: "AUG 2026",
  },
  {
    id: "rohit-deshmukh",
    name: "Rohit Deshmukh",
    role: "AI Sprints Director",
    org: "sh",
    orgName: "KVGCE Sphere Hive",
    memberId: "NOVA-SH-003",
    status: "CORE",
    securityLevel: "LEVEL 4",
    tagline: "SYNAPTIC PIPELINE // ACTIVE LEARNING",
    joined: "AUG 2026",
  },
  {
    id: "nisha-rao",
    name: "Nisha Rao",
    role: "UI/UX Design Lead",
    org: "sh",
    orgName: "KVGCE Sphere Hive",
    memberId: "NOVA-SH-004",
    status: "CORE",
    securityLevel: "LEVEL 4",
    tagline: "INTERFACE LAYER // GRAPHICAL RENDERING",
    joined: "AUG 2026",
  },
  {
    id: "zayan-mehta",
    name: "Zayan Mehta",
    role: "President & Core Coordinator",
    org: "mtc",
    orgName: "Microsoft Club BITS Dubai",
    memberId: "NOVA-MTC-001",
    status: "LEAD",
    securityLevel: "LEVEL 5",
    tagline: "COORDINATION NODE // GLOBAL BROADCAST",
    joined: "AUG 2026",
  },
  {
    id: "amina-al-jamil",
    name: "Amina Al-Jamil",
    role: "Cloud & DevOps Architect",
    org: "mtc",
    orgName: "Microsoft Club BITS Dubai",
    memberId: "NOVA-MTC-002",
    status: "CORE",
    securityLevel: "LEVEL 4",
    tagline: "ORCHESTRATOR NODE // FAULT TOLERANCE",
    joined: "AUG 2026",
  },
  {
    id: "lucas-vance",
    name: "Lucas Vance",
    role: "Cybersecurity & CTF Lead",
    org: "mtc",
    orgName: "Microsoft Club BITS Dubai",
    memberId: "NOVA-MTC-003",
    status: "ACTIVE",
    securityLevel: "LEVEL 4",
    tagline: "DECRYPTION STACK // ADV THREAT INTEL",
    joined: "AUG 2026",
  },
  {
    id: "priyanjali-sen",
    name: "Priyanjali Sen",
    role: "Product Design Specialist",
    org: "mtc",
    orgName: "Microsoft Club BITS Dubai",
    memberId: "NOVA-MTC-004",
    status: "ACTIVE",
    securityLevel: "LEVEL 4",
    tagline: "VALUE STACK // PRODUCT LIFECYCLE",
    joined: "AUG 2026",
  },
];
