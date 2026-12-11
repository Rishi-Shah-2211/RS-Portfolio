export type PrepApp = {
  slug: string;
  exam: string;
  /** qualifier shown after the exam name, e.g. "Academic" */
  variant?: string;
  description: string;
  modules: string[];
  url: string;
  image: string;
};

export const KANAN = {
  id: "kanan-test-labs",
  name: "Kanan Test Labs",
  tagline: "Four exam simulators on one engine.",
  summary:
    "IELTS Academic, IELTS General Training, GRE and SAT practice apps built for Kanan Test Labs, sharing one exam engine.",
  intro:
    "A suite of computer-delivered practice exams for Kanan Test Labs. Timing, scoring, auto-save, resume after a closed browser, and checks for copy-paste and tab switches are shared by all four; each exam's own format is rebuilt on top.",
} as const;

export const PREP_APPS: PrepApp[] = [
  {
    slug: "kanan-ielts-academic",
    exam: "IELTS",
    variant: "Academic",
    description:
      "Full mock tests that mirror the IELTS Academic interface: timed Listening, Reading and Writing, with band estimates and section-by-section review after every attempt.",
    modules: ["Listening", "Reading", "Writing"],
    url: "https://kanan-ielts-academic.vercel.app",
    image: "/screens/kanan-ielts-academic.jpg",
  },
  {
    slug: "kanan-ielts-general",
    exam: "IELTS",
    variant: "General Training",
    description:
      "The same engine set up for General Training: letter-writing tasks, everyday reading passages and band descriptors tuned to the General Training rubric.",
    modules: ["Listening", "Reading", "Writing"],
    url: "https://kanan-ielts-general.vercel.app",
    image: "/screens/kanan-ielts-general.jpg",
  },
  {
    slug: "kanan-gre",
    exam: "GRE",
    description:
      "The shorter GRE format in full: 54 Verbal and Quant questions and an Analytical Writing task, 118 minutes in all, with a scaled estimate from 130 to 170 for each section.",
    modules: ["Analytical Writing", "Verbal", "Quant"],
    url: "https://kanan-gre.vercel.app",
    image: "/screens/kanan-gre.jpg",
  },
  {
    slug: "kanan-sat",
    exam: "SAT",
    description:
      "Full-length Digital SAT practice: 98 questions across two Reading and Writing modules and two Math modules, 134 minutes, running the two-stage adaptive flow.",
    modules: ["Reading and Writing", "Math"],
    url: "https://kanan-sat.vercel.app",
    image: "/screens/kanan-sat.jpg",
  },
];
