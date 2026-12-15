/** Contact details and outside links, kept in one place. */
export const SITE = {
  name: "Rishi Shah",
  url: "https://portfolio-rhs.vercel.app",
  role: "Software engineer",
  location: "Canada",
  email: "rishishah457@gmail.com",
  phone: "+1 (365) 688-5272",
  phoneHref: "tel:+13656885272",
  resume: "/rishi-shah-resume.pdf",
  linkedin: "https://www.linkedin.com/in/rishishah2203",
  linkedinLabel: "linkedin.com/in/rishishah2203",
  github: "https://github.com/rishi-shah-2211",
  githubLabel: "github.com/rishi-shah-2211",
  intro:
    "I design, build and ship data-heavy software end to end: schema, server logic, interface and deployment.",
  principle:
    "Where language models appear in this work, they sit on top of data the code has already computed or fetched, never in place of it.",
} as const;

/** "https://www.kusum-farm.com/" → "kusum-farm.com" */
export function domainOf(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
