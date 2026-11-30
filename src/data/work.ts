/**
 * The products shown on /work, on each case study page and in "Selected work".
 * Every claim and number here comes from the project's repo, its Jira and
 * Confluence, or its published write-up. Keep it that way: no number without
 * a source, no prices, fees, people's names or vendors still being chosen.
 */

export type WorkStatus = "Live" | "Beta" | "In development" | "Internal";

export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for the crop; defaults to the top left. */
  position?: string;
}

export interface WorkLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  /** One sentence that sells the outcome. */
  headline: string;
  /** Who it was for and what was wrong. */
  challenge: string[];
  /** How it was done, step by step. */
  approach: { title: string; body: string }[];
  /** Dated milestones, oldest first. */
  timeline?: { date: string; event: string }[];
  /** The numbers that prove it, each one sourced. */
  results: { value: string; label: string }[];
  /** Screens or images shown in the gallery. */
  gallery?: WorkImage[];
  /** What isn't done yet, said plainly. */
  rough: string[];
  /** The long-form write-up, when there is one. */
  fullStory?: WorkLink;
}

export interface WorkProject {
  slug: string;
  name: string;
  /** What kind of thing it is, shown as the kicker. */
  kind: string;
  status: WorkStatus;
  oneLiner: string;
  built: string[];
  numbers: { value: string; label: string }[];
  stack: string[];
  /**
   * wide: one screenshot. phones: bare screenshots, framed here.
   * screens: exports that already carry their own device frame.
   * type: no image, a typographic panel.
   */
  visual:
    | { type: "wide"; image: WorkImage }
    | { type: "phones"; images: WorkImage[] }
    | { type: "screens"; images: WorkImage[] }
    | { type: "type"; label: string; caption: string };
  links: WorkLink[];
  featured?: boolean;
  caseStudy?: CaseStudy;
}

const yaquedoScreen = (file: string, alt: string, height = 1816): WorkImage => ({
  src: `/work/yaquedo/${file}.png`,
  alt,
  width: 908,
  height,
});

export const work: WorkProject[] = [
  {
    slug: "yaquedo",
    name: "YaQuedó",
    kind: "Home-services marketplace · Mexico",
    status: "In development",
    oneLiner:
      "A marketplace app that brings work to Mexico's plumbers, electricians and HVAC technicians, and a fair, tracked service to the people who hire them.",
    built: [
      "Ten weeks from the first product meeting to iOS and Android builds in QA, with a team where most people don't write code.",
      "Every meeting transcribed and turned into tickets: 40% of the backlog came straight from conversations, recordings or automated follow-up.",
      "19 architecture decisions, each dated, tied to a ticket and priced per month before anyone chose.",
      "An Expo app, four NestJS services on Cloud Run split by security boundary, and an AI diagnosis assistant that strips personal data before any model sees it.",
    ],
    numbers: [
      { value: "10 wks", label: "First meeting to QA builds" },
      { value: "19", label: "Architecture decisions" },
      { value: "142", label: "Tickets done in 7 weeks" },
    ],
    stack: ["React Native", "Expo", "NestJS", "Cloud Run", "Firestore", "Pub/Sub", "Claude + MCP", "Figma"],
    visual: {
      type: "screens",
      images: [
        yaquedoScreen("welcome-splash", "YaQuedó welcome screen with the mascot and the line 'Un pendiente menos'"),
        yaquedoScreen("customer-ai-assistant", "The AI assistant asking a customer about a water leak under the sink"),
        yaquedoScreen("technician-board", "A technician's board with the week's earnings, the next visit and matched jobs", 2282),
      ],
    },
    links: [],
    featured: true,
    caseStudy: {
      headline:
        "From a first conversation to a marketplace app in QA on iOS and Android in ten weeks, with every decision written down.",
      challenge: [
        "Most plumbers, electricians and HVAC technicians in Mexico work informally and find jobs by word of mouth: one month is packed, the next is empty. YaQuedó brings the work to them, with a verified profile and a reputation that grows, and gives customers a fair price, a tracked visit and payment held until the job is done.",
        "The founding team knows the market, the law and the customer, and mostly doesn't write code. A marketplace like this raises questions about labor, payments and trust long before it raises questions about code, and none of them had an answer on day one.",
      ],
      approach: [
        {
          title: "Talking is the interface",
          body: "Product meetings and walkthroughs are transcribed. Claude, connected to Jira and Confluence over MCP, turns them into tickets, and every open question becomes a decision ticket. 94 of the first 233 tickets came straight from meetings, recordings or automated follow-up.",
        },
        {
          title: "One place for every decision",
          body: "50 meeting decisions logged with dates, 48 decision tickets, and a single page of service rules that is updated after every one. Reversals stay in the log instead of disappearing.",
        },
        {
          title: "Every option has a price",
          body: "Each architecture decision lists its alternatives and what it costs per month, so people who don't code can make the call. Critical messages go over WhatsApp because SMS priced 10 to 20 times higher, and the pilot is built to run inside the cloud's free tier.",
        },
        {
          title: "Design and code move together",
          body: "About 112 screens designed in Figma, each paired with an app ticket. Continuous integration refuses a pull request without its ticket and runs lint, types, tests, end-to-end checks and secret scanning, and only changed services deploy.",
        },
        {
          title: "Private by design",
          body: "Card data never touches our servers, a customer's exact address is shared only after a booking is confirmed, events between services carry IDs and never personal data, and the AI assistant redacts personal details before a model sees anything.",
        },
      ],
      timeline: [
        { date: "Sep 21", event: "First product meeting" },
        { date: "Oct 6", event: "Backlog and product documentation set up from the meetings so far" },
        { date: "Oct 12–13", event: "Prototype ported to a native Expo app; first ten architecture decisions made" },
        { date: "Oct 27", event: "Backend services scaffolded and the architecture published" },
        { date: "Nov 15", event: "Backend working end to end, app connected, first Android build on the team's phones" },
        { date: "Nov 18", event: "Every merge deploys the changed services to the development environment" },
        { date: "Nov 26–29", event: "First QA round on Android and on iOS through TestFlight" },
      ],
      results: [
        { value: "10 wks", label: "First meeting to QA builds on iOS and Android" },
        { value: "233", label: "Tickets, 142 done in the first 7 weeks" },
        { value: "40%", label: "Of the backlog written from conversations and follow-up" },
        { value: "19", label: "Architecture decisions, each dated and priced" },
        { value: "42", label: "App screens built" },
        { value: "66", label: "API operations across 4 services" },
      ],
      gallery: [
        yaquedoScreen("customer-home", "Customer home with nine specialties and a service in progress"),
        yaquedoScreen("customer-ai-assistant", "The AI diagnosis assistant in conversation with a customer"),
        yaquedoScreen("customer-tracking", "A technician on the way, with the visit's status steps"),
        yaquedoScreen("technician-board", "The technician's board: earnings, next visit and matched jobs", 2282),
        yaquedoScreen("technician-ai-scheduling-chat", "An AI assistant scheduling visits for a technician in chat"),
        yaquedoScreen("technician-onboarding-level", "Technician onboarding, step three of six: their skill level", 1992),
      ],
      rough: [
        "YaQuedó is in development: QA builds only, no store release yet, and payments run in test mode.",
        "Names in these screens are sample data.",
      ],
      fullStory: {
        label: "How the workflow behind it works",
        href: "https://www.nthchild.one/writing/conversation-in-code-out",
      },
    },
  },
  {
    slug: "boletify",
    name: "Boletify",
    kind: "Ticketing · Live music in Mexico City",
    status: "Beta",
    oneLiner:
      "Ticketing for Mexico City's independent live-music scene: all-in prices, card checkout, QR tickets and door check-in.",
    built: [
      "A Turborepo monorepo with a Next.js web app, an Expo app, shared API and database packages, and a cross-platform UI kit.",
      "Card checkout with 30-minute ticket holds, protection against overselling, and a webhook that verifies every payment event.",
      "Signed QR tickets that can only get in once, even when two doors scan the same ticket at the same moment.",
      "Organizer tools to publish events with ticket tiers and promo codes, follow sales, export buyers and check people in from the browser.",
    ],
    numbers: [
      { value: "24", label: "Pages" },
      { value: "24", label: "API routes" },
      { value: "73", label: "Unit tests" },
    ],
    stack: ["Next.js", "Expo", "tRPC", "Drizzle", "Postgres", "Stripe"],
    visual: {
      type: "wide",
      image: { src: "/work/boletify.png", alt: "Boletify's buyer home featuring a made-up indie rock night with its all-in price", width: 1440, height: 900 },
    },
    links: [],
    featured: true,
  },
  {
    slug: "wallet-pass-renderer",
    name: "Wallet Pass Renderer",
    kind: "Developer tool · Apple Wallet",
    status: "Live",
    oneLiner:
      "A browser-only previewer that draws classic Apple Wallet passes the way an iPhone does.",
    built: [
      "A port of PassKit's field layout (wrapping, shrinking, the header box), checked against PassKit itself in the iOS Simulator with a Swift probe.",
      "All eight Apple barcode formats, with dates, numbers and currency formatted exactly as iOS formats them.",
      "Opens a .pkpass or builds one in a form with a live preview. Nothing is uploaded: share links keep the pass in the URL.",
    ],
    numbers: [
      { value: "85/86", label: "Test passes within 0.7 pt of PassKit" },
      { value: "~40k", label: "Layout variants stress-tested" },
      { value: "5", label: "Pass styles" },
    ],
    stack: ["React 19", "TypeScript", "Vite", "Swift"],
    visual: {
      type: "wide",
      image: { src: "/work/wallet-pass-renderer.png", alt: "Wallet Pass Renderer configuring an event ticket next to its live preview", width: 1440, height: 900 },
    },
    links: [
      { label: "Open it", href: "https://walletpass-renderer.vercel.app" },
      { label: "Code", href: "https://github.com/nthchild2/walletpass-renderer" },
    ],
    featured: true,
  },
  {
    slug: "mapa-colonias",
    name: "Mexico City colonias map",
    kind: "Open-data map · Mexico City",
    status: "Live",
    oneLiner:
      "An interactive map comparing about 1,500 Mexico City colonias on estimated rent, crime reports and buildings.",
    built: [
      "About 26 hours from the first prompt to a public, bilingual map.",
      "A rent model built from open data: official averages set each borough's level, and listing data sets the differences inside it.",
      "Five attempts scored against reference figures kept out of the model, taking the typical error from 35–72% to 12–34%.",
    ],
    numbers: [
      { value: "26 h", label: "First prompt to live" },
      { value: "1,462", label: "Colonias with a rent estimate" },
      { value: "12–34%", label: "Typical error, down from 35–72%" },
    ],
    stack: ["MapLibre GL", "WebGL", "Python", "scikit-learn"],
    visual: {
      type: "wide",
      image: { src: "/work/mapa-colonias.png", alt: "Map of Mexico City's colonias shaded by estimated monthly rent", width: 2400, height: 1520, position: "85% 40%" },
    },
    links: [
      { label: "Open the map", href: "https://mapa-colonias-cdmx.vercel.app/en/" },
    ],
    caseStudy: {
      headline:
        "Free official data put the typical rent far from what people actually pay. In about 26 hours it became a public map that closes most of that gap, and says how far off it still is.",
      challenge: [
        "Mexico City publishes careful, free figures on rent, but they describe what households report paying, not what a flat costs today. A first model built only on them was honest and useless: it put most colonias in the same narrow band.",
        "The goal was a map anyone could open to compare colonias on rent, crime reports, buildings and street life, in Spanish and English, without hiding how good each estimate is.",
      ],
      approach: [
        {
          title: "Start from sources that already exist",
          body: "Official borough averages set each borough's level and public listing data sets the differences inside it: 13,333 listings, 163 monthly quotes and official figures for 7 boroughs.",
        },
        {
          title: "Score every attempt against figures the model never saw",
          body: "Five model versions, each measured against reference figures held out of training. The typical error fell from 35–72% to 12–34%, and every colonia shows a range, not a single number.",
        },
        {
          title: "Measure, change, measure again",
          body: "The map itself was tuned the same way: label recalculations per camera orbit fell from 665 to 11, and the worst frame from 174 ms to 12 ms.",
        },
        {
          title: "Publish only what should be public",
          body: "An allow-list decides what reaches the repository, the site is deployed from a clean rebuild that comes out byte-identical, and 14 paths that shouldn't exist all return 404.",
        },
      ],
      results: [
        { value: "26 h", label: "First prompt to a live map" },
        { value: "1,521", label: "Colonias mapped" },
        { value: "1,462", label: "With a rent estimate" },
        { value: "12–34%", label: "Typical error, down from 35–72%" },
        { value: "174 → 12 ms", label: "Worst frame while orbiting" },
        { value: "2", label: "Languages, Spanish and English" },
      ],
      gallery: [
        { src: "/work/mapa-colonias.png", alt: "Estimated monthly rent by colonia across Mexico City", width: 2400, height: 1520 },
      ],
      rough: [
        "Rents are estimates with a range, not listings, and the map says so on every colonia.",
      ],
      fullStory: {
        label: "The full story of the model",
        href: "https://www.nthchild.one/writing/mexico-city-rent-map-open-data",
      },
    },
  },
  {
    slug: "bitacora",
    name: "Bitácora",
    kind: "Private health record",
    status: "Internal",
    oneLiner:
      "A local-first health record: original files rebuilt into one SQLite vault, read by an app that cannot write to it.",
    built: [
      "28 sources and 26,956 original files frozen in checksummed archives and rebuilt into one database of 10.4 million rows.",
      "Every fact keeps the exact quote it came from: 569 of 569 were found word for word in their document.",
      "A working app in six days and 32 commits, and later a refactor into a shared kit proven identical screen by screen.",
    ],
    numbers: [
      { value: "28", label: "Sources" },
      { value: "10.4M", label: "Rows" },
      { value: "569/569", label: "Facts verified word for word" },
    ],
    stack: ["Python", "SQLite", "Swift", "Node", "React"],
    visual: {
      type: "wide",
      image: { src: "/work/bitacora.jpg", alt: "The Bitácora design in its light and dark themes, shown with made-up data", width: 2416, height: 1684 },
    },
    links: [],
    caseStudy: {
      headline:
        "Records scattered across phone exports, lab PDFs, scans and a drawer of paper, rebuilt into one private record that can be checked fact by fact.",
      challenge: [
        "One person's health history lived in 28 places: device exports, memory cards, lab reports, imaging studies, photographed paper and notes. None of them agreed on format, and some disagreed on facts.",
        "The record had to last decades, survive any one app or vendor, and be trustworthy enough to take to a doctor, without putting the data anywhere it shouldn't be.",
      ],
      approach: [
        {
          title: "Originals stay frozen",
          body: "26,956 original files sit in checksummed, read-only archives. The database is never edited by hand: a pipeline rebuilds it from the originals in stages, one per source, and rolls back a failed import.",
        },
        {
          title: "Every fact cites its source",
          body: "Each extracted fact keeps the exact quote it came from and counts as verified only when that quote is found in its document. 21 conflicts between documents and what the person said were logged: 19 settled, 2 left open on purpose.",
        },
        {
          title: "An app that can't change the record",
          body: "The viewer runs only on the owner's computer, answers read-only requests and opens the vault read-only. Changes go through the pipeline, never through the app.",
        },
        {
          title: "Refactor with proof",
          body: "Moving the shared parts into a design and server kit removed 1,697 lines. 132 of 132 screen snapshots and 84 of 84 API responses came out identical, and the comparison caught a 0.008 px shift and fonts that had silently stopped loading.",
        },
        {
          title: "Check against something we didn't build",
          body: "Before acting on one of its own charts, the same raw files were loaded into an independent open-source tool. Record counts matched exactly, the chart turned out to draw the wrong one of two similar fields, and after the fix both tools agreed.",
        },
      ],
      results: [
        { value: "28", label: "Sources in one record" },
        { value: "10.4M", label: "Rows rebuilt from the originals" },
        { value: "569/569", label: "Facts found word for word in their source" },
        { value: "6 days", label: "To a first working app, in 32 commits" },
        { value: "132/132", label: "Screens identical after the refactor" },
        { value: "84/84", label: "API responses identical after the refactor" },
      ],
      gallery: [
        { src: "/work/bitacora.jpg", alt: "The Bitácora design system in light and dark, shown with made-up data", width: 2416, height: 1684 },
      ],
      rough: [
        "Bitácora is a private, single-user tool and isn't distributed. Its screens here use made-up data.",
      ],
      fullStory: {
        label: "How the record was built",
        href: "https://www.nthchild.one/writing/private-health-record-vault",
      },
    },
  },
  {
    slug: "sat-cfdi",
    name: "sat-cfdi",
    kind: "Mexican e-invoicing",
    status: "In development",
    oneLiner:
      "A TypeScript library and local app that issue, stamp and cancel Mexican CFDI 4.0 invoices.",
    built: [
      "A TypeScript port of python-satcfdi: the CFDI 4.0 builder, Pagos 2.0, SAT authentication, status queries and bulk download.",
      "Hand-written XML canonicalization for signed cancellations, with no added dependency.",
      "A local app that stamps through a PAC, prints the PDF with the SAT verification QR and emails it. Tested on sandbox data only.",
    ],
    numbers: [
      { value: "414", label: "Tests passing" },
      { value: "31", label: "Recorded decisions" },
    ],
    stack: ["TypeScript", "Node", "SQLite", "pdf-lib"],
    visual: { type: "type", label: "CFDI 4.0", caption: "Issue · Stamp · Cancel" },
    links: [],
  },
];

export const featuredWork = work.filter((p) => p.featured);
export const caseStudies = work.filter((p) => p.caseStudy);
export const findWork = (slug: string) => work.find((p) => p.slug === slug);
