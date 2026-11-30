/**
 * English copy for everything that isn't project data (that lives in
 * src/data, both languages side by side). es.ts must have the same shape.
 */
export const en = {
  meta: {
    siteTitle: "Obelisk Software",
    siteDescription:
      "An AI-native product studio in Mexico City. Your team talks, we ship the software: product sprints, AI-assisted team workflows, data products and verification.",
    ogDescription:
      "Your team talks. We ship the software. An AI-native product studio in Mexico City.",
    work: {
      title: "Work — Obelisk Software",
      description:
        "A home-services marketplace, a ticketing platform, an Apple Wallet pass previewer, an open-data rent map of Mexico City, a private health record and Mexican e-invoicing, with the numbers behind each.",
    },
    services: {
      title: "Services — Obelisk Software",
      description:
        "Product sprints, AI-assisted team workflows, data products and verification. Each one backed by a product we've built.",
    },
    about: {
      title: "About — Obelisk Software",
      description:
        "An AI-native product studio in Mexico City, founded in 2026. We build our own products first, and sell what they taught us.",
    },
    contact: {
      title: "Contact — Obelisk Software",
      description:
        "Tell us what you're building. We'll respond within one business day with an honest take on whether we can help.",
    },
  },
  nav: {
    work: "Work",
    services: "Services",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    otherLanguage: "Español",
    otherLanguageLabel: "Ver este sitio en español",
  },
  common: {
    letsTalk: "Let's talk",
    getInTouch: "Get in touch",
    bookCall: "Book a call",
    readCaseStudy: "Read the case study",
    allWork: "All work",
  },
  status: {
    Live: "Live",
    Beta: "Beta",
    "In development": "In development",
    Internal: "Internal",
  },
  home: {
    kicker: "AI-native product studio · Mexico City",
    h1a: "Your team talks.",
    h1b: "We ship the software.",
    lead: "Decisions made in conversation become tickets, a priced architecture and working apps, documented as we go and checked before they reach you. AI agents do the writing; people make the calls.",
    seeWork: "See the work",
    /** Each figure comes from a project on /work and links to it. */
    proof: [
      { value: "10 weeks", label: "First meeting to iOS and Android QA builds", project: "YaQuedó", href: "/work/yaquedo" },
      { value: "26 hours", label: "First prompt to a live public map", project: "Colonias map", href: "/work/mapa-colonias" },
      { value: "6 days", label: "28 data sources to a working app", project: "Bitácora", href: "/work/bitacora" },
      { value: "40%", label: "Of a product backlog written from meetings", project: "YaQuedó", href: "/work/yaquedo" },
    ],
    marquee: ["Talk", "Decide", "Price", "Build", "Verify", "Ship"],
    work: {
      kicker: "Selected work",
      title: "What we've built",
      subtitle:
        "A marketplace in QA on iOS and Android, a ticketing platform in beta, and a developer tool that matches Apple's own rendering.",
    },
    method: {
      kicker: "How we work",
      title: "Agents write. People decide.",
      subtitle: "The same six habits behind every project on this site. Each one comes with the proof.",
    },
    services: {
      kicker: "What we do",
      title: "Four ways to work together",
      subtitle: "Each one is something we've already done, for ourselves first.",
      more: "Full service details",
    },
    cta: {
      kicker: "Ready?",
      title: "Tell us what you're building.",
      body: "We'll tell you straight whether we're the right fit, what it would take and what it would cost to run. If we're not, we'll point you somewhere better.",
    },
  },
  workPage: {
    kicker: "Work",
    title: "What we've built",
    subtitle:
      "Our own products, in the market and in development, and the tools we build to work faster. Every number on this page comes from the project itself: its repository, its tickets or its published write-up.",
    cta: "Have something like this in mind?",
  },
  caseStudy: {
    challenge: "The challenge",
    approach: "How we worked",
    timeline: "Timeline",
    builtWith: "Built with",
    rough: "What's still rough",
    cta: "Want this for your team?",
  },
  servicesPage: {
    kicker: "Services",
    title: "What we can do for you",
    subtitle:
      "Four offers, each one something we've already shipped. Every card links to the project that proves it.",
    forLabel: "For",
    included: "What's included",
    endWith: "You end with",
    proof: "Proof",
    engagement: {
      kicker: "Engagements",
      title: "How working with us works",
      items: [
        {
          title: "Fixed scope, written down",
          body: "Every engagement starts with a scope and a decision log you can read. When something changes, the log says what, when and why.",
        },
        {
          title: "Priced to run, not only to build",
          body: "You see what each option costs per month before you choose, and we design to cost close to nothing until there is real traffic.",
        },
        {
          title: "You own everything",
          body: "Code, designs, tickets and documentation live in your accounts from day one. Any engineer or coding agent can pick up where we stop.",
        },
        {
          title: "Spanish and English",
          body: "Based in Mexico City, working in both languages, with full overlap with US time zones.",
        },
      ],
    },
    cta: {
      kicker: "Start here",
      title: "Not sure which fits?",
      body: "Tell us what you're trying to do. We'll tell you which of these it is, or whether it's none of them.",
    },
  },
  about: {
    kicker: "About",
    title: "We build our own products first.",
    subtitle:
      "Obelisk Software is an AI-native product studio in Mexico City, founded in 2026. Everything we sell, we've done for ourselves.",
    storyLabel: "The story",
    story1:
      "Obelisk started with a product, not a pitch. YaQuedó, a marketplace that brings work to Mexico's home-repair technicians, was built with a team that knows the market and the law and mostly doesn't write code. To make that work, we turned meetings into the interface: AI agents connected to Jira, Confluence and Figma took the notes, opened the tickets and kept the decisions, and ten weeks after the first meeting the app was in QA on iOS and Android.",
    story2Before:
      "The same way of working built a ticketing platform, a developer tool that matches Apple's own rendering, a public rent map of Mexico City in about 26 hours, and a private record that rebuilds 28 sources into one database that can be checked fact by fact. Those projects are on our ",
    story2Link: "work page",
    story2After: ", with the numbers.",
    story3:
      "The name is deliberate. An obelisk is precise, enduring and built to outlast everything around it. That's the standard we hold the work to.",
    whoLabel: "Who you work with",
    who1: "Obelisk was founded by Carlos Cortes, a product engineer with more than nine years building mobile and web apps for companies like Nestlé Purina, DreamBox Learning and Banco PagaTodo, from fintech to education to consumer apps.",
    who2: "You talk to the person doing the work. AI agents do the drafting, so a small team covers product, design, mobile, backend and data, and you never get handed to someone you haven't met.",
    who3: "We work from Mexico City, in Spanish and English, with full overlap with US time zones.",
    resume: "Carlos's full résumé",
    principles: {
      kicker: "Principles",
      title: "How we think",
      items: [
        {
          title: "Talking is the interface",
          body: "A conversation nobody wrote down is gone for good. So every meeting is transcribed, and every decision lands in a ticket and a log.",
        },
        {
          title: "Every option has a price",
          body: "Engineering belongs at the business table. When a choice has a monthly cost, the people deciding see it before they decide.",
        },
        {
          title: "Agents write, people decide",
          body: "AI drafts the tickets, documents, screens and code. A person reads it, turns down the good-enough answer, and owns the call.",
        },
        {
          title: "Gaps stay gaps",
          body: "Every project ends with a list of what's still rough. We'd rather publish the caveat than a number that looks better than it is.",
        },
      ],
    },
    stack: {
      kicker: "Stack",
      title: "What our products run on",
      items: [
        { label: "AI", items: "Claude and MCP across Jira, Confluence, Figma and GitHub; Gemini on Vertex AI; Apple's on-device models" },
        { label: "Apps", items: "React Native and Expo, Next.js, React, TypeScript, Swift" },
        { label: "Backend & data", items: "NestJS, Node, tRPC, Python, Postgres, Firestore, SQLite" },
        { label: "Cloud & delivery", items: "Google Cloud Run, Pub/Sub, Vercel, GitHub Actions, EAS" },
      ],
    },
    cta: {
      kicker: "Work with us",
      title: "Think we're the right fit?",
      body: "Tell us what you're building. We'll be straight with you about whether we can help.",
    },
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk.",
    subtitle: "Tell us what you're working on. We'll get back to you within one business day.",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      message: "Message",
      messagePlaceholder: "Tell us about your project...",
      send: "Send message",
      sending: "Sending...",
      sentTitle: "Message sent.",
      sentBody: "We'll be in touch at",
      required: "All fields are required.",
      notDelivered: "We couldn't send your message.",
      bookInstead: "Book a call instead",
    },
    preferTalk: "Prefer to talk?",
    expectLabel: "What to expect",
    expect: [
      "We respond within one business day.",
      "We'll ask a few focused questions about your project.",
      "If we can help, we'll propose a scope, a timeline and what it costs to run.",
      "If we can't, we'll tell you — and point you somewhere better.",
    ],
    whereLabel: "Where we are",
    where: "Based in Mexico City, working in Spanish and English, with full overlap with US time zones.",
  },
  notFound: {
    title: "This page doesn't exist.",
    body: "It may have moved, or the link may be wrong.",
    back: "Back to the start",
  },
  og: {
    tag: "AI-NATIVE PRODUCT STUDIO · MEXICO CITY",
    line1: "Your team talks.",
    line2: "We ship the software.",
    services: "Product sprints · AI team workflows · Data products · Verification",
  },
};

export type Dictionary = typeof en;
