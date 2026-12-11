export const EXPERIENCE = [
  {
    org: "WeblogySphere Pvt. Ltd.",
    short: "WeblogySphere",
    role: "Software engineer intern, front end",
    place: "Vadodara, Gujarat",
    when: "January to April 2025",
    bullets: [
      "Designed and shipped the GlowScape landing page with responsive Tailwind layouts.",
      "Delivered Ecommercely, a full-stack e-commerce build, on my own from schema to production.",
      "Integrated Stripe payments and Prisma over PostgreSQL on a Next.js, TypeScript and React Native stack.",
    ],
  },
  {
    org: "TatvaSoft",
    short: "TatvaSoft",
    role: "Software engineer intern",
    place: "Ahmedabad, Gujarat",
    when: "May 2024",
    bullets: [
      "Built role-based access with JWTs for the Virtual Community Support platform, covering admins, organisers and volunteers.",
      "Brought scattered operations together in one admin dashboard for missions and users.",
      "Shipped the volunteer flows for finding missions, applying for roles and updating profiles.",
    ],
  },
] as const;

export const PUBLICATION = {
  title: "Integrating Voting Classifiers to Predict Customer Churn in the Banking Sector",
  conference:
    "5th International Conference on Artificial Intelligence and Smart Energy (ICAIS 2025)",
  host: "JCT College of Engineering and Technology, Coimbatore, 30–31 January 2025",
  publisher: "Springer",
  pages: "21–30",
  doi: "10.1007/978-3-031-90482-0_2",
} as const;

type Degree = { degree: string; school: string; status?: string };

/** Most recent first. */
export const EDUCATION: Degree[] = [
  {
    degree: "Master of Business Analytics and Artificial Intelligence (MBAI)",
    school: "Ontario Tech University, Oshawa",
    status: "In progress",
  },
  {
    degree: "B.Tech, Computer Science and Engineering (IoT)",
    school: "GCET, Gujarat",
  },
];

export const TOOLS = [
  { group: "Languages", items: ["TypeScript", "Python", "JavaScript", "SQL", "C and C++", "Java"] },
  {
    group: "Frameworks",
    items: [
      "Next.js", "React", "Tailwind CSS", "Framer Motion",
      "Three.js and react-three-fiber", "TanStack Query", "Zod", "shadcn/ui",
    ],
  },
  {
    group: "Data and machine learning",
    items: [
      "PostgreSQL", "Drizzle", "Prisma", "scikit-learn", "XGBoost",
      "ONNX and ONNX Runtime Web", "NumPy", "pandas",
    ],
  },
  {
    group: "Language models",
    items: ["Groq (Llama 3.3 70B)", "OpenAI SDK", "Copilots grounded in live PostgreSQL data"],
  },
  {
    group: "Platforms",
    items: ["Vercel", "Supabase", "Neon", "Capacitor", "Electron", "Turborepo"],
  },
] as const;
