/**
 * What Obelisk sells. Each offer is backed by a project on /work: the proof
 * names it and links to it. Don't add an offer we have no proof for.
 */

export interface Service {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  /** Who usually buys it. */
  forWho: string;
  description: string;
  includes: string[];
  /** What you have at the end. */
  outcome: string;
  proof: { text: string; project: string };
  /** contain: show the whole image (phone screens); cover: fill the banner. */
  image: { src: string; alt: string; position?: string; fit?: "cover" | "contain" };
}

export const services: Service[] = [
  {
    slug: "product-sprint",
    number: "01",
    title: "Product sprint",
    tagline: "From the first meeting to an app in your hands.",
    forWho: "Founders and teams who know their market better than they know code.",
    description:
      "You bring the idea and the people who know the business. We run the conversations, turn every decision into a ticket and a priced architecture, design the screens and build the app and its backend, on infrastructure that costs close to nothing until there is real traffic.",
    includes: [
      "Recorded discovery sessions turned into a backlog and a decision log",
      "Architecture decisions with alternatives and monthly cost",
      "Screens designed in Figma, each tied to a ticket",
      "iOS and Android app (React Native / Expo) or a web app (Next.js)",
      "Backend on Google Cloud or Vercel, scaled to zero when idle",
      "CI/CD, QA rounds with a written plan, and builds your team can install",
    ],
    outcome: "A working app in QA, its documentation, and a backlog any engineer or coding agent can pick up.",
    proof: { text: "YaQuedó: first meeting to iOS and Android QA builds in 10 weeks.", project: "yaquedo" },
    image: { src: "/work/yaquedo/welcome-splash.png", alt: "YaQuedó's welcome screen", position: "50% 20%", fit: "contain" },
  },
  {
    slug: "ai-workflow",
    number: "02",
    title: "AI-assisted team workflow",
    tagline: "Make your meetings write the backlog.",
    forWho: "Teams that decide in calls and lose half of it by Friday.",
    description:
      "We connect Claude to the tools your team already uses, Jira, Confluence, Figma and GitHub, over MCP. Meetings become tickets, open questions become tracked decisions, documentation updates itself after each decision, and every pull request is tied to the ticket that asked for it.",
    includes: [
      "Meeting and recording transcripts turned into tagged tickets",
      "Open questions tracked as decision tickets until someone decides",
      "One source-of-truth page updated after every decision",
      "Automated follow-up on closed tickets and their dependents",
      "CI that refuses work without its ticket",
      "A short playbook so the team keeps it running",
    ],
    outcome: "A team that decides by talking and a record of every decision that nobody had to type.",
    proof: { text: "YaQuedó: 94 of the first 233 tickets came from conversations and follow-up.", project: "yaquedo" },
    image: { src: "/work/yaquedo/customer-ai-assistant.png", alt: "An AI assistant in conversation", position: "50% 25%", fit: "contain" },
  },
  {
    slug: "data-products",
    number: "03",
    title: "Data products",
    tagline: "From scattered data to something you can publish.",
    forWho: "Media, civic and real-estate teams, and anyone sitting on records they can't use.",
    description:
      "Open data, exports, PDFs, scans or paper: we inventory the sources, build a pipeline that rebuilds everything from the originals, score the results against figures the model never saw, and publish a map, dashboard or app that says how sure it is.",
    includes: [
      "An inventory of every source and what it can and can't say",
      "A pipeline that rebuilds the dataset from frozen originals",
      "Models scored against held-out reference figures",
      "A fact-by-fact link back to the source document",
      "A bilingual public map, dashboard or private viewer",
      "Published caveats and a list of what's still rough",
    ],
    outcome: "A dataset you can rebuild and audit, and a product people can open.",
    proof: { text: "Colonias map: from first prompt to live in about 26 hours.", project: "mapa-colonias" },
    image: { src: "/work/mapa-colonias.png", alt: "A rent map of Mexico City", position: "85% 40%" },
  },
  {
    slug: "verification",
    number: "04",
    title: "Verification and technical advisory",
    tagline: "Check it before you bet on it.",
    forWho: "Teams about to act on a dashboard, an AI analysis, a migration or a refactor.",
    description:
      "A second pair of eyes that doesn't take the first answer. We reconcile your numbers against an independent source, find the root cause when they disagree, prove a refactor changed nothing, and review architecture with every option priced.",
    includes: [
      "Reconciliation against an independent tool or source",
      "Root cause when the numbers disagree",
      "Screen-by-screen and API-by-API proof that a refactor changed nothing",
      "Architecture review with priced alternatives",
      "A decision brief written for the people who decide",
    ],
    outcome: "A decision made on a number you've checked, not one that only looks right.",
    proof: { text: "Bitácora: 132 of 132 screens and 84 of 84 API responses identical after a refactor.", project: "bitacora" },
    image: { src: "/work/bitacora.jpg", alt: "Bitácora's design in light and dark", position: "0% 0%" },
  },
];
