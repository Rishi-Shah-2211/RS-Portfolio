/**
 * One screen in a scroll story. `at` is the point of the screenshot (in %)
 * that the frame centres on when `zoom` is above 1, so consecutive steps on
 * the same screenshot read as one camera moving across the interface.
 */
export type Frame = {
  src: string;
  alt: string;
  at?: [number, number];
  zoom?: number;
  /** object-position for wide screenshots cropped into the 16:10 frame */
  position?: string;
};

export type Project = {
  slug: string;
  name: string;
  /** shorter name for tight spaces such as the /work progress rail */
  short?: string;
  tagline: string;
  /** one sentence, used in lists */
  summary: string;
  url: string;
  year: string;
  role: string;
  stack: string[];
  /** the three steps told on /work, one per frame */
  story: { what: string; how: string; result: string };
  /** long-form case study on /work/[slug], one per frame */
  problem: string;
  approach: string;
  outcome: string;
  highlights: string[];
  frames: [Frame, Frame, Frame];
  /** the screen shown in the home page index when the first frame would look like a neighbour's */
  cover?: Frame;
  /** further screens shown after the case study */
  more?: Frame[];
};

export const PROJECTS: Project[] = [
  {
    slug: "vantage",
    name: "Vantage",
    tagline: "Founder analytics, benchmarked against a 500-company cohort.",
    summary:
      "Places a SaaS startup's metrics against a 500-company cohort and drafts an investor memo from the result.",
    url: "https://vantage-rs.vercel.app",
    year: "2026",
    role: "Founder and engineer",
    stack: [
      "Next.js 15", "TypeScript", "Tailwind v4", "Drizzle", "Neon Postgres",
      "Better Auth", "Groq (Llama 3.3 70B)", "@react-pdf/renderer", "Recharts",
    ],
    story: {
      what:
        "Vantage shows a Canadian SaaS founder where their metrics sit against a cohort of 500 comparable companies, then writes the result up as an investor memo.",
      how:
        "Percentiles and growth rates are computed in TypeScript, the same way every time. The language model receives only those finished figures and is limited to the wording around them.",
      result:
        "Every number in a memo can be reproduced from the data behind it. The model shapes the story; it cannot add a figure.",
    },
    problem:
      "Early-stage founders tend to benchmark themselves on anecdotes: a number from a podcast, a friend's last round. There is no cheap way to see where you actually sit against a comparable cohort, and general-purpose AI tools will happily invent the figures instead of computing them.",
    approach:
      "The maths and the prose are built as two separate layers. Percentiles and growth rates are computed deterministically in TypeScript against a 500-company synthetic cohort. The language model only ever receives those computed figures and is scoped to narrative wording. Authentication, a normalised Drizzle schema and PDF export complete a single-pass investor memo.",
    outcome:
      "Every figure in a generated memo is reproducible from the underlying data. The model shapes the story but cannot invent a number, and a founder gets a percentile read and an export-ready memo in one pass.",
    highlights: [
      "A 500-company synthetic benchmarking cohort",
      "A strict line between computed numbers and generated prose",
      "An investor memo exported to PDF in a single pass",
    ],
    frames: [
      { src: "/screens/vantage.jpg", alt: "Vantage home page, headed “Know where you stand. Know where to go.”" },
      { src: "/screens/vantage-2.jpg", alt: "Vantage benchmark panel placing a founder's metrics against cohort percentiles", at: [50, 46], zoom: 1.3 },
      { src: "/screens/vantage-3.jpg", alt: "Vantage instruments: cohort comparison, future simulator, priority pyramid and playbook library" },
    ],
  },
  {
    slug: "planmate",
    name: "Planmate",
    tagline: "Roadmap planning with a copilot grounded in your live data.",
    summary:
      "Scores a backlog, packs it into quarters by capacity and dependencies, and answers questions about the plan from live data.",
    url: "https://planmate-rs.vercel.app",
    year: "2026",
    role: "Engineering",
    stack: [
      "Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL",
      "Tailwind v4", "Framer Motion", "JWT (jose)", "bcryptjs",
    ],
    story: {
      what:
        "Planmate turns a backlog into a quarterly roadmap. Features are scored on weighted criteria, then packed into quarters by team capacity and dependencies.",
      how:
        "A scenario simulator puts two quarters side by side before anything is committed. The copilot answers plain-language questions against the signed-in user's live roadmap rows, not a stale export.",
      result:
        "Trade-offs are visible while they can still change. Sign-in runs end to end on jose JWTs, bcrypt and a normalised Prisma 7 schema.",
    },
    problem:
      "Roadmap tools tend to either score features or track capacity, rarely both. Quarterly trade-offs end up argued from memory in a meeting instead of read off the plan.",
    approach:
      "A weighted-scoring engine feeds dependency-aware capacity packing, and a scenario simulator places two quarters side by side. The copilot answers natural-language questions against the authenticated user's live roadmap rows rather than an export.",
    outcome:
      "Trade-offs become visible before a commitment is made, and the copilot's answers move as the data moves. Authentication is handled end to end with jose JWTs, bcrypt and a normalised Prisma 7 schema.",
    highlights: [
      "Two quarters compared side by side in a scenario simulator",
      "A copilot grounded in each user's live roadmap",
      "End-to-end authentication with jose JWTs, bcrypt and Prisma 7",
    ],
    frames: [
      { src: "/screens/planmate.jpg", alt: "Planmate home page, headed “Turn scattered ideas into a roadmap your team can defend.”" },
      { src: "/screens/planmate-3.jpg", alt: "Planmate board showing the AI roadmap copilot and the scenario simulator", at: [30, 58], zoom: 1.3 },
      { src: "/screens/planmate-2.jpg", alt: "Planmate overview with sample features, weighted scores and quarterly capacity" },
    ],
  },
  {
    slug: "optivise",
    name: "Optivise",
    tagline: "Multi-tenant supply-chain intelligence with a grounded copilot.",
    summary:
      "An inventory dashboard whose copilot queries each operator's own data, scoped by tenant at query time.",
    url: "https://optivise-rs.vercel.app",
    year: "2026",
    role: "Engineering and architecture",
    stack: [
      "Next.js 16", "TypeScript", "Prisma", "PostgreSQL",
      "Tailwind v4", "Radix UI", "shadcn/ui", "TanStack Query",
      "OpenAI SDK", "Turborepo", "pnpm",
    ],
    story: {
      what:
        "Optivise is an inventory dashboard for shops: stock simulation sits next to a copilot that answers plain-language questions over PostgreSQL.",
      how:
        "Each operator's context is fetched from the database at the moment of the question, scoped to their tenant. The boundary is enforced in the data layer, not written into a prompt.",
      result:
        "Answers reflect the operator's own stock instead of generic advice, and one tenant's rows cannot reach another's answers.",
    },
    problem:
      "Supply-chain copilots answer in generalities because they never see the operator's own data. Wiring that data in is easy to do badly: in a multi-tenant system, a careless fix leaks one operator's rows into another's answers.",
    approach:
      "Tenant-scoped context is pulled from PostgreSQL at query time, so each operator's questions resolve against only their own rows. Inventory simulation runs beside the copilot in one dashboard, built in a Turborepo and pnpm monorepo with shared TypeScript and ESLint configuration.",
    outcome:
      "Responses reflect operator-specific state instead of generic advice, and the tenancy boundary is enforced where the data is fetched rather than trusted to instructions.",
    highlights: [
      "Multi-tenant: context scoped to each operator at query time",
      "A Turborepo and pnpm monorepo with shared TypeScript and ESLint",
      "Inventory simulation alongside copilot queries",
    ],
    frames: [
      { src: "/screens/optivise.jpg", alt: "Optivise command centre with stock, inventory and alert metrics" },
      { src: "/screens/optivise-2.jpg", alt: "Optivise sign-in, where each shop enters its own tenant", at: [72, 50], zoom: 1.35 },
      { src: "/screens/optivise.jpg", alt: "Optivise analytics: category performance and supplier geography", at: [45, 84], zoom: 1.5 },
    ],
  },
  {
    slug: "bellwether",
    name: "Bellwether",
    tagline: "Three growth models, compared in the browser.",
    summary:
      "Predicts a SaaS company's year-over-year growth with three trained models that run client-side through ONNX.",
    url: "https://bellwether-rs.vercel.app",
    year: "2026",
    role: "Engineering and machine learning",
    stack: [
      "Python", "scikit-learn", "XGBoost", "ONNX", "skl2onnx",
      "Next.js 15", "Three.js", "react-three-fiber", "TypeScript",
    ],
    story: {
      what:
        "Bellwether predicts the year-over-year growth a SaaS company's numbers should produce, using models trained on the operating profiles of 500 companies.",
      how:
        "Linear regression, random forest and XGBoost were trained in Python, exported to ONNX and run in the visitor's browser. No server sits between a question and its prediction.",
      result:
        "On this dataset linear regression beat both ensembles, and the site says so plainly. Four interactive 3D scenes make each model's behaviour visible.",
    },
    problem:
      "Model-comparison demos usually hide the model behind an API, so the visitor trusts a black box and pays a network round trip for every prediction. The tidy narrative rarely survives contact with the actual numbers.",
    approach:
      "Three models were trained in Python on a 500-row SaaS dataset, exported through skl2onnx to ONNX and run client-side. Their behaviour is shown through four interactive react-three-fiber scenes rather than static charts.",
    outcome:
      "Predictions run with nothing on a server in the request path. The honest result, linear regression outperforming both ensemble baselines on this dataset, is reported rather than buried under a more impressive-sounding model.",
    highlights: [
      "Linear regression beat both ensemble baselines, and the result is reported as it is",
      "Python to ONNX to in-browser inference, with no API hop",
      "Four interactive 3D scenes built with react-three-fiber",
    ],
    frames: [
      { src: "/screens/bellwether.jpg", alt: "Bellwether home page, headed “Where you stand, learned from where they sat.”" },
      { src: "/screens/bellwether-3.jpg", alt: "Bellwether feature cards, including inference in the browser", at: [30, 64], zoom: 1.45 },
      { src: "/screens/bellwether-3.jpg", alt: "Bellwether card describing the three regression models and what the comparison found", at: [30, 30], zoom: 1.45 },
    ],
    // its home page shares Vantage's layout, so the index shows its feature cards instead
    cover: {
      src: "/screens/bellwether-3.jpg",
      alt: "Bellwether feature cards: three regression models, the comparison with Vantage, inference in the browser and the 3D charts",
    },
  },
  {
    slug: "kusum-farm",
    name: "Kusum Farm",
    tagline: "A wedding venue's day, told from sunrise to night.",
    summary:
      "A site in three languages for a seventeen-vigha wedding venue in Petlad, Gujarat, built around a scroll-driven wedding day.",
    // the apex domain's TLS handshake fails; www serves correctly
    url: "https://www.kusum-farm.com",
    year: "2026",
    role: "Design and development",
    stack: ["Next.js 15", "TypeScript", "Tailwind v4", "Framer Motion", "Vercel"],
    story: {
      what:
        "Kusum Farm is a wedding venue on seventeen vighas outside Petlad, Gujarat, with room for up to 10,000 guests. The site reads in English, Gujarati and Hindi.",
      how:
        "The centre of the site is the day of a wedding, told as you scroll: six rituals from the welcome to the farewell, on a rail that runs from sunrise to night.",
      result:
        "The estate's four spaces and a gallery follow the story, so a family can picture the whole day before they make an inquiry.",
    },
    problem:
      "A new venue had the scale families look for, seventeen vighas and room for 10,000 guests, but nothing online that showed what a day there feels like. Most venue sites are a list of halls and a phone number.",
    approach:
      "The site follows a wedding day. Six scenes, from Padharo, the welcome, to Vidaai, the farewell, advance along a time-of-day rail as the visitor scrolls, each with its ritual named in Gujarati and English. The estate's four spaces and a photo gallery follow, on the venue's own domain.",
    outcome:
      "Families and planners can walk through a full day at the venue, in the language they read most comfortably, before they make an inquiry.",
    highlights: [
      "A six-scene wedding day on a sunrise-to-night scroll rail",
      "English, Gujarati and Hindi throughout",
      "Live on the venue's own domain",
    ],
    frames: [
      { src: "/screens/kusum-farm.jpg", alt: "Kusum Farm welcome screen with પધારો, Padharo, the welcome" },
      { src: "/screens/kusum-farm-2.jpg", alt: "The day at Kusum: the Bhojan scene on the sunrise-to-night rail", at: [50, 40], zoom: 1.15 },
      { src: "/screens/kusum-farm-3.jpg", alt: "The estate's spaces: the Heritage Lawn and the Bride and Groom Villas" },
    ],
    more: [{ src: "/screens/kusum-farm-4.jpg", alt: "Kusum Farm gallery: the courtyards, the entrance and wedding décor" }],
  },
  {
    slug: "gurukrupa-jewellers",
    name: "Gurukrupa Jewellers",
    short: "Gurukrupa",
    tagline: "A Petlad jewellery house, in ten collections.",
    summary:
      "A catalogue in three languages for a family jeweller in Petlad, open since 1978, with ten collections and WhatsApp enquiries.",
    url: "https://gurukrupa-jewellers.vercel.app",
    year: "2026",
    role: "Design and development",
    stack: ["Next.js 15", "TypeScript", "Tailwind v4", "Framer Motion", "Vercel"],
    story: {
      what:
        "Gurukrupa Jewellers has sold gold and diamonds in Petlad since 1978. The site presents the house in English, Gujarati and Hindi.",
      how:
        "Ten collections, from bridal couture to temple and antique pieces, each open as a complete category. The photographs were cleaned and colour-graded as one set, so pieces read the way they do under showroom light.",
      result:
        "Customers can browse before they visit, book a visit, and send any piece to the showroom over WhatsApp, the channel it already sells through.",
    },
    problem:
      "A family showroom with three generations of customers had nowhere to send people between visits, and quick phone photos did not do the pieces justice.",
    approach:
      "A categorised catalogue spans ten collections, from bridal couture and daily wear to watches, mangalsutras, and temple and antique jewellery. The photo pipeline was cleaned and colour-graded so each piece reads the way it does under showroom light.",
    outcome:
      "Customers can browse the collections before walking in, book a visit, and send a piece straight to the showroom on WhatsApp, the channel it already sells through.",
    highlights: [
      "Ten collections, each a complete category",
      "One colour-graded photo set across the catalogue",
      "English, Gujarati and Hindi, with WhatsApp enquiries",
    ],
    frames: [
      { src: "/screens/gurukrupa-jewellers.jpg", alt: "Gurukrupa Jewellers home page: Petlad jewellers since 1978", position: "20% 50%" },
      { src: "/screens/gurukrupa-jewellers-2.jpg", alt: "Bridal couture collection photographed as one colour-graded set" },
      { src: "/screens/gurukrupa-jewellers-3.jpg", alt: "The men's bracelets category with the visit prompt" },
    ],
    more: [{ src: "/screens/gurukrupa-jewellers-4.jpg", alt: "Gurukrupa Jewellers collection photography" }],
  },
  {
    slug: "bizmate",
    name: "Bizmate",
    tagline: "Daily business, organised across web, mobile and desktop.",
    summary:
      "Sales, cash flow, customer credit and a day-close audit for small businesses, shipped to five platforms from one codebase.",
    url: "https://bizmate-temp.vercel.app",
    year: "2026",
    role: "Solo, end to end",
    stack: [
      "Next.js 16", "React 19", "TypeScript", "Supabase", "Postgres RLS",
      "Capacitor", "Electron", "Tailwind v4", "Zustand",
    ],
    story: {
      what:
        "Bizmate keeps a small business's daily books: sales, cash in and out, customer credit, and daily, monthly and yearly figures, in English or Gujarati.",
      how:
        "One Next.js codebase ships to the web, Android, iOS, Windows and macOS through Capacitor and Electron. Roles are enforced in Postgres with row-level security, not in the interface.",
      result:
        "Access rules hold even if an app is tampered with, data syncs across devices in real time, and a day-close audit trail keeps each day's books defensible.",
    },
    problem:
      "Small businesses track sales, credit and daily cash in notebooks and WhatsApp threads. Most software built for them assumes one device, one language and an accountant on hand.",
    approach:
      "One Next.js codebase is wrapped for Android, iOS, Windows and macOS through Capacitor and Electron. Roles are enforced in the database with Postgres row-level security rather than in the interface, with realtime sync across devices and English and Gujarati throughout.",
    outcome:
      "Five platforms ship from a single codebase, access rules hold even if a client is tampered with, and a day-close audit trail keeps the day's books defensible.",
    highlights: [
      "Five platforms from one codebase: web, Android, iOS, Windows and macOS",
      "Role-based access enforced by Postgres row-level security",
      "Realtime sync across devices, in English and Gujarati",
    ],
    frames: [
      { src: "/screens/bizmate.jpg", alt: "Bizmate sign-in screen, headed “Daily business, organised.”" },
      { src: "/screens/bizmate.jpg", alt: "Bizmate's feature list: sales, cash flow, credit, analytics and the day-close audit", at: [22, 58], zoom: 1.7 },
      { src: "/screens/bizmate.jpg", alt: "Bizmate sign-in panel, where the database decides each user's role", at: [74, 50], zoom: 1.7 },
    ],
  },
];
