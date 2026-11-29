/**
 * The products shown on /work and in "Selected work" on the home page.
 * Every claim and number here comes from the project's own repo, docs or
 * published case study. Keep it that way: no number without a source.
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
  /** One wide image, or several phone screens shown side by side. */
  visual:
    | { type: "wide"; image: WorkImage }
    | { type: "phones"; images: WorkImage[] }
    | { type: "type"; label: string; caption: string };
  links: WorkLink[];
  featured?: boolean;
}

export const work: WorkProject[] = [
  {
    slug: "yaquedo",
    name: "YaQuedó",
    kind: "Home-services marketplace · Mexico",
    status: "In development",
    oneLiner:
      "A marketplace app connecting homeowners in Mexico with nearby, verified plumbers, electricians and HVAC technicians.",
    built: [
      "An Expo app for customers and technicians, with a typed client generated from the API's OpenAPI spec and a demo mode that runs on mock data.",
      "Four NestJS services on Cloud Run, split by security boundary: the public API, notifications, payments, and an internal admin behind IAP.",
      "An AI diagnosis assistant with swappable models and a rules fallback, which strips personal data before anything reaches a model.",
      "Infrastructure designed around cost: services scale to zero, each is capped at one instance, and the dev project has a billing kill switch.",
    ],
    numbers: [
      { value: "42", label: "Screens" },
      { value: "66", label: "API operations" },
      { value: "4", label: "Services" },
    ],
    stack: ["React Native", "Expo", "NestJS", "Cloud Run", "Firestore", "Pub/Sub", "Gemini"],
    visual: {
      type: "phones",
      images: [
        { src: "/work/yaquedo-client-home.png", alt: "Customer home: pick a service category and follow a technician on the way", width: 390, height: 844 },
        { src: "/work/yaquedo-client-offers.png", alt: "A customer's request with offers from three technicians", width: 390, height: 844 },
        { src: "/work/yaquedo-tech-board.png", alt: "Technician home with the week's earnings and open jobs", width: 780, height: 1850 },
      ],
    },
    links: [
      { label: "Case study", href: "https://www.nthchild.one/writing/conversation-in-code-out" },
    ],
    featured: true,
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
      "A rent model built from open data: official averages set each borough's level, and listing data sets the differences inside it.",
      "One self-contained page with MapLibre and custom WebGL layers, in Spanish and English.",
      "About 26 hours from the first prompt to a public map.",
    ],
    numbers: [
      { value: "1,521", label: "Colonias" },
      { value: "1,462", label: "With a rent estimate" },
      { value: "12–34%", label: "Typical error, down from 35–72%" },
    ],
    stack: ["MapLibre GL", "WebGL", "Python", "scikit-learn"],
    visual: {
      type: "wide",
      image: { src: "/work/mapa-colonias.png", alt: "Map of Mexico City's colonias shaded by estimated monthly rent", width: 2400, height: 1520, position: "85% 40%" },
    },
    links: [
      { label: "Open the map", href: "https://mapa-colonias-cdmx.vercel.app/en/" },
      { label: "Case study", href: "https://www.nthchild.one/writing/mexico-city-rent-map-open-data" },
    ],
  },
  {
    slug: "bitacora",
    name: "Bitácora",
    kind: "Private health record",
    status: "Internal",
    oneLiner:
      "A local-first health record: original files rebuilt into one SQLite vault, read by an app that cannot write to it.",
    built: [
      "A Python pipeline that builds the vault in stages, archives the originals with SHA-256 checks and rolls back a failed import.",
      "Every fact keeps the exact quote it came from, and counts as verified only when that quote is found in its document.",
      "Documents are read on the machine with Apple's Vision, PDFKit and on-device model. Nothing leaves the computer.",
      "Its design and read-only server core became a shared kit that a second viewer already reuses.",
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
    links: [
      { label: "Case study", href: "https://www.nthchild.one/writing/private-health-record-vault" },
    ],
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
