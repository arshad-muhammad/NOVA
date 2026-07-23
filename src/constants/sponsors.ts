export interface Sponsor {
  id: string;
  name: string;
  displayName: string;
  role: string;
  displayRole: string;
  logo: string;
}

export const sponsorsData: Sponsor[] = [
  {
    id: "sponsor-kvgce",
    name: "KVGCE",
    displayName: "KVGCE",
    role: "HOST COLLEGE",
    displayRole: "HOST",
    logo: "/kvgce-logo.png"
  },
  {
    id: "sponsor-bits",
    name: "BITS PILANI DUBAI",
    displayName: "BITS DUBAI",
    role: "PARTNERED COLLEGE",
    displayRole: "PARTNER",
    logo: "/bits-logo-partner.png"
  },
  {
    id: "sponsor-xyz",
    name: "GEN.XYZ",
    displayName: "GEN.XYZ",
    role: "DOMAIN SPONSOR",
    displayRole: "DOMAIN",
    logo: "/xyz-logo.png"
  }
];
