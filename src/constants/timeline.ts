export interface TimelineStep {
  number: string;
  tag: string;
  title: string;
  time: string;
  description: string;
}

export const timelineSteps: TimelineStep[] = [
  {
    number: "01",
    tag: "✦ SPARK",
    title: "Innovation Challenge",
    time: "Aug 1 - Aug 25, 2026",
    description: "Submit your problem statement, solution idea, and a short pitch video online. Our expert panel will review all submissions and select the most promising ideas to advance.",
  },
  {
    number: "02",
    tag: "✦ ROADSHOW I",
    title: "HACK[AI]THON 2.0",
    time: "August 15, 2026",
    description: "First physical qualifier sprints at VTU Belagavi & HACKNOVA at IIT Tirupati. Compete in intense 24-hour coding marathons.",
  },
  {
    number: "03",
    tag: "✦ ROADSHOW II",
    title: "KVGCE Qualifier",
    time: "September 12, 2026",
    description: "Partner college innovation qualifier rounds hosted at KVGCE campus. Engage in workshops, mentoring sessions, and preliminary judging.",
  },
  {
    number: "04",
    tag: "✦ ROADSHOW III",
    title: "AI Build Sprint",
    time: "October 8, 2026",
    description: "Fast-paced design, UI/UX sprints, and cloud engineering qualifiers. Show off your rapid prototyping skills and architecture planning.",
  },
  {
    number: "05",
    tag: "✦ SELECTION",
    title: "Finalist Screening",
    time: "Late October 2026",
    description: "Evaluations close. Winning roadshow teams secure direct Dubai tickets. Prepare your final pitches and refine your prototypes.",
  },
  {
    number: "06",
    tag: "✦ FINALE",
    title: "Grand Finale Dubai",
    time: "November 12 & 13, 2026",
    description: "The ultimate 24-hour innovation hackathon at BITS Pilani Dubai Campus. Present your fully functional solutions to global tech leaders.",
  },
];
