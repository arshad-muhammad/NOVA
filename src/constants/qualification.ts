export interface QualificationStep {
  num: string;
  text: string;
}

export const steps: QualificationStep[] = [
  { num: "01", text: "Choose a Track" },
  { num: "02", text: "Participate in Selected Mode" },
  { num: "03", text: "Get Selected" },
  { num: "04", text: "Participate in Final" },
];
