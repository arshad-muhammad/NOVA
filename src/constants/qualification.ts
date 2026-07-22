export interface QualificationStep {
  num: string;
  text: string;
  description: string;
}

export const steps: QualificationStep[] = [
  {
    num: "01",
    text: "Choose a Track",
    description: "Select from Track A (IIT Roadshow), Track B (Non-IIT Roadshow), or Track C (Global Online Submission) to begin your journey."
  },
  {
    num: "02",
    text: "Participate",
    description: "Attend live hackathons at partner campuses or submit your pitch deck & demo video online via Unstop/HackerEarth."
  },
  {
    num: "03",
    text: "Get Selected",
    description: "Top teams from both the Roadshow qualifier events and the online submissions will receive invitations to the finals."
  },
  {
    num: "04",
    text: "Grand Finale",
    description: "Compete at the BITS Pilani Dubai Campus on November 14 & 15, 2026, for the grand prize pool and global recognition."
  }
];
