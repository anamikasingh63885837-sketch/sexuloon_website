export type QuizOption = {
  id: string;
  label: string;
  redFlag?: boolean;
  weight?: number;
};

export type QuizQuestion = {
  id: string;
  block: "intent" | "symptom" | "lifestyle" | "screen" | "context";
  text: string;
  hint?: string;
  type: "single" | "multi";
  options: QuizOption[];
  showIf?: (answers: Record<string, string | string[]>) => boolean;
};

export const INTENT_VALUES = ["pe", "ed", "stamina", "exploring"] as const;
export type IntentValue = (typeof INTENT_VALUES)[number];

export const QUIZ: QuizQuestion[] = [
  {
    id: "intent",
    block: "intent",
    text: "What brings you here today?",
    type: "single",
    options: [
      { id: "pe", label: "Premature ejaculation" },
      { id: "ed", label: "Erectile difficulties" },
      { id: "stamina", label: "Low stamina or libido" },
      { id: "exploring", label: "Just exploring" },
    ],
  },
  {
    id: "age",
    block: "context",
    text: "How old are you?",
    type: "single",
    options: [
      { id: "u22", label: "Under 22" },
      { id: "22_30", label: "22 to 30" },
      { id: "31_40", label: "31 to 40" },
      { id: "41_55", label: "41 to 55" },
      { id: "55p", label: "55 or older" },
    ],
  },
  {
    id: "frequency_pe",
    block: "symptom",
    text: "How often do you finish before you (or your partner) would prefer?",
    hint: "There's no right answer — most men land between 'sometimes' and 'often'.",
    type: "single",
    options: [
      { id: "almost_never", label: "Almost never", weight: 0 },
      { id: "sometimes", label: "Sometimes", weight: 1 },
      { id: "often", label: "Often", weight: 2 },
      { id: "almost_always", label: "Almost always", weight: 3 },
    ],
    showIf: (a) => a.intent === "pe",
  },
  {
    id: "duration_pe",
    block: "symptom",
    text: "On average, roughly how long?",
    type: "single",
    options: [
      { id: "lt1", label: "Under 1 minute" },
      { id: "1_3", label: "1 to 3 minutes" },
      { id: "3_5", label: "3 to 5 minutes" },
      { id: "5p", label: "5+ minutes" },
    ],
    showIf: (a) => a.intent === "pe",
  },
  {
    id: "ed_freq",
    block: "symptom",
    text: "How often have erections been hard to get or keep?",
    type: "single",
    options: [
      { id: "almost_never", label: "Almost never", weight: 0 },
      { id: "sometimes", label: "Sometimes", weight: 1 },
      { id: "often", label: "Often", weight: 2 },
      { id: "almost_always", label: "Almost always", weight: 3 },
    ],
    showIf: (a) => a.intent === "ed",
  },
  {
    id: "morning_erection",
    block: "symptom",
    text: "Morning erections — typical pattern?",
    type: "single",
    options: [
      { id: "regular", label: "Most mornings" },
      { id: "sometimes", label: "A few times a week" },
      { id: "rare", label: "Rarely" },
      { id: "never", label: "Almost never" },
    ],
    showIf: (a) => a.intent === "ed",
  },
  {
    id: "duration_months",
    block: "symptom",
    text: "How long has this been going on?",
    type: "single",
    options: [
      { id: "lt1", label: "Less than 1 month" },
      { id: "1_3", label: "1 to 3 months" },
      { id: "3_12", label: "3 to 12 months" },
      { id: "1y_p", label: "More than a year" },
    ],
  },
  {
    id: "sleep",
    block: "lifestyle",
    text: "On a typical weeknight, how many hours do you sleep?",
    type: "single",
    options: [
      { id: "lt5", label: "Less than 5", weight: 2 },
      { id: "5_6", label: "5 to 6", weight: 1 },
      { id: "7_8", label: "7 to 8", weight: 0 },
      { id: "8p", label: "More than 8", weight: 0 },
    ],
  },
  {
    id: "alcohol",
    block: "lifestyle",
    text: "Alcohol — typical week?",
    type: "single",
    options: [
      { id: "none", label: "None" },
      { id: "occ", label: "1-2 times" },
      { id: "freq", label: "3-5 times" },
      { id: "daily", label: "Most days" },
    ],
  },
  {
    id: "smoke",
    block: "lifestyle",
    text: "Smoking?",
    type: "single",
    options: [
      { id: "no", label: "No" },
      { id: "occ", label: "Occasionally" },
      { id: "daily", label: "Daily" },
      { id: "exsmoker", label: "Quit within last 2 years" },
    ],
  },
  {
    id: "stress",
    block: "lifestyle",
    text: "Stress level the last 4 weeks?",
    type: "single",
    options: [
      { id: "low", label: "Low" },
      { id: "med", label: "Moderate" },
      { id: "high", label: "High" },
      { id: "very_high", label: "Very high" },
    ],
  },
  {
    id: "screen_cardiac",
    block: "screen",
    text: "Have you experienced chest pain on exertion in the last year?",
    hint: "We ask because some treatment paths require a doctor's review first.",
    type: "single",
    options: [
      { id: "no", label: "No" },
      { id: "yes", label: "Yes", redFlag: true },
    ],
  },
  {
    id: "screen_diabetes",
    block: "screen",
    text: "Diagnosed with diabetes or pre-diabetes?",
    type: "single",
    options: [
      { id: "no", label: "No" },
      { id: "yes", label: "Yes", redFlag: true },
      { id: "unsure", label: "Not sure" },
    ],
  },
  {
    id: "screen_meds",
    block: "screen",
    text: "Are you currently taking any of: nitrates, blood-thinners, antidepressants, or BP medications?",
    type: "single",
    options: [
      { id: "no", label: "No" },
      { id: "yes", label: "Yes", redFlag: true },
      { id: "unsure", label: "Not sure" },
    ],
  },
  {
    id: "pincode",
    block: "context",
    text: "Your PIN code? (helps us check delivery — won't be saved with your assessment)",
    hint: "Optional — skip is fine.",
    type: "single",
    options: [
      { id: "share", label: "I'll share it" },
      { id: "skip", label: "Skip for now" },
    ],
  },
];

export function isRedFlagged(answers: Record<string, string | string[]>) {
  return QUIZ.some((q) => {
    const value = answers[q.id];
    if (!value) return false;
    return q.options.some((o) => o.redFlag && (value === o.id || (Array.isArray(value) && value.includes(o.id))));
  });
}

export function recommendProduct(answers: Record<string, string | string[]>): string | null {
  if (isRedFlagged(answers)) return null;
  const intent = answers.intent;
  if (intent === "pe") return "sthir";
  if (intent === "ed") return "pravah";
  if (intent === "stamina") return "tej";
  return null;
}
