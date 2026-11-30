/**
 * What Obelisk sells. Each offer is backed by a project on /work: the proof
 * names it and links to it. Don't add an offer we have no proof for.
 * Text is written once per language; use getServices(lang).
 */
import { resolve, type L, type Locale, type Resolved } from "@/i18n/config";

interface RawService {
  slug: string;
  number: string;
  title: L;
  tagline: L;
  /** Who usually buys it. */
  forWho: L;
  description: L;
  includes: L[];
  /** What you have at the end. */
  outcome: L;
  proof: { text: L; project: string };
  /** contain: show the whole image (phone screens); cover: fill the banner. */
  image: { src: string; alt: L; position?: string; fit?: "cover" | "contain" };
}

export type Service = Resolved<RawService>;

const services: RawService[] = [
  {
    slug: "product-sprint",
    number: "01",
    title: { en: "Product sprint", es: "Sprint de producto" },
    tagline: {
      en: "From the first meeting to an app in your hands.",
      es: "De la primera reunión a una app en tus manos.",
    },
    forWho: {
      en: "Founders and teams who know their market better than they know code.",
      es: "Fundadores y equipos que conocen su mercado mejor que el código.",
    },
    description: {
      en: "You bring the idea and the people who know the business. We run the conversations, turn every decision into a ticket and a priced architecture, design the screens and build the app and its backend, on infrastructure that costs close to nothing until there is real traffic.",
      es: "Tú traes la idea y a la gente que conoce el negocio. Nosotros llevamos las conversaciones, convertimos cada decisión en un ticket y en una arquitectura con costos, diseñamos las pantallas y construimos la app y su backend, sobre infraestructura que cuesta casi nada hasta que haya tráfico real.",
    },
    includes: [
      {
        en: "Recorded discovery sessions turned into a backlog and a decision log",
        es: "Sesiones de descubrimiento grabadas, convertidas en backlog y registro de decisiones",
      },
      {
        en: "Architecture decisions with alternatives and monthly cost",
        es: "Decisiones de arquitectura con alternativas y costo mensual",
      },
      {
        en: "Screens designed in Figma, each tied to a ticket",
        es: "Pantallas diseñadas en Figma, cada una ligada a un ticket",
      },
      {
        en: "iOS and Android app (React Native / Expo) or a web app (Next.js)",
        es: "App para iOS y Android (React Native / Expo) o app web (Next.js)",
      },
      {
        en: "Backend on Google Cloud or Vercel, scaled to zero when idle",
        es: "Backend en Google Cloud o Vercel, que escala a cero cuando no se usa",
      },
      {
        en: "CI/CD, QA rounds with a written plan, and builds your team can install",
        es: "CI/CD, rondas de QA con plan escrito y builds que tu equipo puede instalar",
      },
    ],
    outcome: {
      en: "A working app in QA, its documentation, and a backlog any engineer or coding agent can pick up.",
      es: "Una app funcionando en QA, su documentación y un backlog que cualquier ingeniero o agente de código puede retomar.",
    },
    proof: {
      text: {
        en: "YaQuedó: first meeting to iOS and Android QA builds in 10 weeks.",
        es: "YaQuedó: de la primera reunión a builds de QA en iOS y Android en 10 semanas.",
      },
      project: "yaquedo",
    },
    image: {
      src: "/work/yaquedo/welcome-splash.png",
      alt: { en: "YaQuedó's welcome screen", es: "Pantalla de bienvenida de YaQuedó" },
      position: "50% 20%",
      fit: "contain",
    },
  },
  {
    slug: "ai-workflow",
    number: "02",
    title: { en: "AI-assisted team workflow", es: "Flujo de trabajo de equipo con IA" },
    tagline: {
      en: "Make your meetings write the backlog.",
      es: "Que tus reuniones escriban el backlog.",
    },
    forWho: {
      en: "Teams that decide in calls and lose half of it by Friday.",
      es: "Equipos que deciden en llamadas y para el viernes ya perdieron la mitad.",
    },
    description: {
      en: "We connect Claude to the tools your team already uses, Jira, Confluence, Figma and GitHub, over MCP. Meetings become tickets, open questions become tracked decisions, documentation updates itself after each decision, and every pull request is tied to the ticket that asked for it.",
      es: "Conectamos a Claude con las herramientas que tu equipo ya usa, Jira, Confluence, Figma y GitHub, por medio de MCP. Las reuniones se vuelven tickets, las preguntas abiertas se vuelven decisiones con seguimiento, la documentación se actualiza sola después de cada decisión y cada pull request queda ligado al ticket que lo pidió.",
    },
    includes: [
      {
        en: "Meeting and recording transcripts turned into tagged tickets",
        es: "Transcripciones de reuniones y grabaciones convertidas en tickets etiquetados",
      },
      {
        en: "Open questions tracked as decision tickets until someone decides",
        es: "Preguntas abiertas como tickets de decisión hasta que alguien decide",
      },
      {
        en: "One source-of-truth page updated after every decision",
        es: "Una sola página de verdad que se actualiza después de cada decisión",
      },
      {
        en: "Automated follow-up on closed tickets and their dependents",
        es: "Seguimiento automático de tickets cerrados y de los que dependen de ellos",
      },
      { en: "CI that refuses work without its ticket", es: "Integración continua que rechaza trabajo sin ticket" },
      {
        en: "A short playbook so the team keeps it running",
        es: "Una guía corta para que el equipo lo mantenga funcionando",
      },
    ],
    outcome: {
      en: "A team that decides by talking and a record of every decision that nobody had to type.",
      es: "Un equipo que decide hablando y un registro de cada decisión que nadie tuvo que escribir.",
    },
    proof: {
      text: {
        en: "YaQuedó: 94 of the first 233 tickets came from conversations and follow-up.",
        es: "YaQuedó: 94 de los primeros 233 tickets salieron de conversaciones y seguimiento.",
      },
      project: "yaquedo",
    },
    image: {
      src: "/work/yaquedo/customer-ai-assistant.png",
      alt: { en: "An AI assistant in conversation", es: "Un asistente de IA en conversación" },
      position: "50% 25%",
      fit: "contain",
    },
  },
  {
    slug: "data-products",
    number: "03",
    title: { en: "Data products", es: "Productos de datos" },
    tagline: {
      en: "From scattered data to something you can publish.",
      es: "De datos regados a algo que puedes publicar.",
    },
    forWho: {
      en: "Media, civic and real-estate teams, and anyone sitting on records they can't use.",
      es: "Medios, organizaciones civiles, equipos inmobiliarios y cualquiera con registros que no puede usar.",
    },
    description: {
      en: "Open data, exports, PDFs, scans or paper: we inventory the sources, build a pipeline that rebuilds everything from the originals, score the results against figures the model never saw, and publish a map, dashboard or app that says how sure it is.",
      es: "Datos abiertos, exportaciones, PDF, escaneos o papel: hacemos el inventario de las fuentes, construimos un pipeline que reconstruye todo desde los originales, calificamos los resultados contra cifras que el modelo nunca vio y publicamos un mapa, tablero o app que dice qué tan seguro está.",
    },
    includes: [
      {
        en: "An inventory of every source and what it can and can't say",
        es: "Un inventario de cada fuente y de lo que puede y no puede decir",
      },
      {
        en: "A pipeline that rebuilds the dataset from frozen originals",
        es: "Un pipeline que reconstruye los datos desde originales congelados",
      },
      {
        en: "Models scored against held-out reference figures",
        es: "Modelos calificados contra cifras de referencia apartadas",
      },
      {
        en: "A fact-by-fact link back to the source document",
        es: "Un vínculo dato por dato con el documento original",
      },
      {
        en: "A bilingual public map, dashboard or private viewer",
        es: "Un mapa o tablero público en dos idiomas, o un visor privado",
      },
      {
        en: "Published caveats and a list of what's still rough",
        es: "Advertencias publicadas y una lista de lo que sigue incompleto",
      },
    ],
    outcome: {
      en: "A dataset you can rebuild and audit, and a product people can open.",
      es: "Datos que puedes reconstruir y auditar, y un producto que la gente puede abrir.",
    },
    proof: {
      text: {
        en: "Colonias map: from first prompt to live in about 26 hours.",
        es: "Mapa de colonias: del primer prompt a estar en línea en unas 26 horas.",
      },
      project: "mapa-colonias",
    },
    image: {
      src: "/work/mapa-colonias.png",
      alt: { en: "A rent map of Mexico City", es: "Un mapa de rentas de la Ciudad de México" },
      position: "85% 40%",
    },
  },
  {
    slug: "verification",
    number: "04",
    title: { en: "Verification and technical advisory", es: "Verificación y asesoría técnica" },
    tagline: { en: "Check it before you bet on it.", es: "Compruébalo antes de apostarle." },
    forWho: {
      en: "Teams about to act on a dashboard, an AI analysis, a migration or a refactor.",
      es: "Equipos a punto de actuar con base en un tablero, un análisis hecho con IA, una migración o una refactorización.",
    },
    description: {
      en: "A second pair of eyes that doesn't take the first answer. We reconcile your numbers against an independent source, find the root cause when they disagree, prove a refactor changed nothing, and review architecture with every option priced.",
      es: "Un segundo par de ojos que no se queda con la primera respuesta. Conciliamos tus números contra una fuente independiente, encontramos la causa cuando no coinciden, probamos que una refactorización no cambió nada y revisamos la arquitectura con el costo de cada opción.",
    },
    includes: [
      {
        en: "Reconciliation against an independent tool or source",
        es: "Conciliación contra una herramienta o fuente independiente",
      },
      {
        en: "Root cause when the numbers disagree",
        es: "La causa de fondo cuando los números no coinciden",
      },
      {
        en: "Screen-by-screen and API-by-API proof that a refactor changed nothing",
        es: "Prueba, pantalla por pantalla y API por API, de que una refactorización no cambió nada",
      },
      {
        en: "Architecture review with priced alternatives",
        es: "Revisión de arquitectura con alternativas y sus costos",
      },
      {
        en: "A decision brief written for the people who decide",
        es: "Un resumen de decisión escrito para quienes deciden",
      },
    ],
    outcome: {
      en: "A decision made on a number you've checked, not one that only looks right.",
      es: "Una decisión tomada con un número que comprobaste, no con uno que solo se ve bien.",
    },
    proof: {
      text: {
        en: "Bitácora: 132 of 132 screens and 84 of 84 API responses identical after a refactor.",
        es: "Bitácora: 132 de 132 pantallas y 84 de 84 respuestas de la API idénticas tras una refactorización.",
      },
      project: "bitacora",
    },
    image: {
      src: "/work/bitacora.jpg",
      alt: { en: "Bitácora's design in light and dark", es: "El diseño de Bitácora en claro y oscuro" },
      position: "0% 0%",
    },
  },
];

export const getServices = (lang: Locale): Service[] => resolve(services, lang);
