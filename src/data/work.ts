/**
 * The products shown on /work, on each case study page and in "Selected work".
 * Every claim and number here comes from the project's repo, its Jira and
 * Confluence, or its published write-up. Keep it that way: no number without
 * a source, no prices, fees, people's names or vendors still being chosen.
 *
 * Text is written once per language ({ en, es }) right next to each other, so
 * the two never drift apart. Use getWork(lang) to read it in one language.
 */
import { resolve, type L, type Locale, type Resolved } from "@/i18n/config";

export type WorkStatus = "Live" | "Beta" | "In development" | "Internal";

interface RawImage {
  src: string;
  alt: L;
  width: number;
  height: number;
  /** CSS object-position for the crop; defaults to the top left. */
  position?: string;
}

interface RawLink {
  label: L;
  href: string | L;
}

interface RawCaseStudy {
  /** One sentence that sells the outcome. */
  headline: L;
  /** Who it was for and what was wrong. */
  challenge: L[];
  /** How it was done, step by step. */
  approach: { title: L; body: L }[];
  /** Dated milestones, oldest first. */
  timeline?: { date: L; event: L }[];
  /** The numbers that prove it, each one sourced. */
  results: { value: string | L; label: L }[];
  /** Screens or images shown in the gallery. */
  gallery?: RawImage[];
  /** What isn't done yet, said plainly. */
  rough: L[];
  /** The long-form write-up, when there is one. */
  fullStory?: RawLink;
}

interface RawProject {
  slug: string;
  name: string | L;
  /** What kind of thing it is, shown as the kicker. */
  kind: L;
  status: WorkStatus;
  oneLiner: L;
  built: L[];
  numbers: { value: string | L; label: L }[];
  stack: string[];
  /**
   * wide: one screenshot. phones: bare screenshots, framed here.
   * screens: exports that already carry their own device frame.
   * type: no image, a typographic panel.
   */
  visual:
    | { type: "wide"; image: RawImage }
    | { type: "phones"; images: RawImage[] }
    | { type: "screens"; images: RawImage[] }
    | { type: "type"; label: string; caption: L };
  links: RawLink[];
  featured?: boolean;
  caseStudy?: RawCaseStudy;
}

export type WorkProject = Resolved<RawProject>;
export type WorkImage = Resolved<RawImage>;
export type WorkLink = Resolved<RawLink>;
export type CaseStudy = Resolved<RawCaseStudy>;

const yaquedoScreen = (file: string, alt: L, height = 1816): RawImage => ({
  src: `/work/yaquedo/${file}.png`,
  alt,
  width: 908,
  height,
});

const ARTICLE_NOTE = " (en inglés)";

const projects: RawProject[] = [
  {
    slug: "yaquedo",
    name: "YaQuedó",
    kind: {
      en: "Home-services marketplace · Mexico",
      es: "Marketplace de servicios del hogar · México",
    },
    status: "In development",
    oneLiner: {
      en: "A marketplace app that brings work to Mexico's plumbers, electricians and HVAC technicians, and a fair, tracked service to the people who hire them.",
      es: "Una app que le lleva trabajo a plomeros, electricistas y técnicos de clima en México, y un servicio justo y con seguimiento a quienes los contratan.",
    },
    built: [
      {
        en: "Ten weeks from the first product meeting to iOS and Android builds in QA, with a team where most people don't write code.",
        es: "Diez semanas de la primera reunión de producto a builds de iOS y Android en QA, con un equipo donde la mayoría no programa.",
      },
      {
        en: "Every meeting transcribed and turned into tickets: 40% of the backlog came straight from conversations, recordings or automated follow-up.",
        es: "Cada reunión se transcribe y se convierte en tickets: 40% del backlog salió directo de conversaciones, grabaciones o seguimiento automático.",
      },
      {
        en: "19 architecture decisions, each dated, tied to a ticket and priced per month before anyone chose.",
        es: "19 decisiones de arquitectura, cada una con fecha, ligada a un ticket y con su costo mensual antes de elegir.",
      },
      {
        en: "An Expo app, four NestJS services on Cloud Run split by security boundary, and an AI diagnosis assistant that strips personal data before any model sees it.",
        es: "Una app en Expo, cuatro servicios NestJS en Cloud Run separados por frontera de seguridad y un asistente de diagnóstico con IA que quita los datos personales antes de que un modelo los vea.",
      },
    ],
    numbers: [
      { value: { en: "10 wks", es: "10 sem" }, label: { en: "First meeting to QA builds", es: "De la primera reunión a builds de QA" } },
      { value: "19", label: { en: "Architecture decisions", es: "Decisiones de arquitectura" } },
      { value: "142", label: { en: "Tickets done in 7 weeks", es: "Tickets cerrados en 7 semanas" } },
    ],
    stack: ["React Native", "Expo", "NestJS", "Cloud Run", "Firestore", "Pub/Sub", "Claude + MCP", "Figma"],
    visual: {
      type: "screens",
      images: [
        yaquedoScreen("welcome-splash", {
          en: "YaQuedó welcome screen with the mascot and the line 'Un pendiente menos'",
          es: "Pantalla de bienvenida de YaQuedó con la mascota y la frase 'Un pendiente menos'",
        }),
        yaquedoScreen("customer-ai-assistant", {
          en: "The AI assistant asking a customer about a water leak under the sink",
          es: "El asistente de IA le pregunta a un cliente por una fuga de agua bajo el fregadero",
        }),
        yaquedoScreen(
          "technician-board",
          {
            en: "A technician's board with the week's earnings, the next visit and matched jobs",
            es: "Tablero del técnico con las ganancias de la semana, la próxima visita y trabajos sugeridos",
          },
          2282
        ),
      ],
    },
    links: [],
    featured: true,
    caseStudy: {
      headline: {
        en: "From a first conversation to a marketplace app in QA on iOS and Android in ten weeks, with every decision written down.",
        es: "De una primera conversación a una app de marketplace en QA en iOS y Android en diez semanas, con cada decisión por escrito.",
      },
      challenge: [
        {
          en: "Most plumbers, electricians and HVAC technicians in Mexico work informally and find jobs by word of mouth: one month is packed, the next is empty. YaQuedó brings the work to them, with a verified profile and a reputation that grows, and gives customers a fair price, a tracked visit and payment held until the job is done.",
          es: "En México, la mayoría de los plomeros, electricistas y técnicos de clima trabaja de manera informal y consigue clientes de boca en boca: un mes está lleno y el siguiente vacío. YaQuedó les lleva el trabajo, con un perfil verificado y una reputación que crece, y le da al cliente un precio justo, una visita con seguimiento y un pago que se retiene hasta que el trabajo queda.",
        },
        {
          en: "The founding team knows the market, the law and the customer, and mostly doesn't write code. A marketplace like this raises questions about labor, payments and trust long before it raises questions about code, and none of them had an answer on day one.",
          es: "El equipo fundador conoce el mercado, la ley y al cliente, y en su mayoría no programa. Un marketplace así plantea preguntas laborales, de pagos y de confianza mucho antes que preguntas de código, y el primer día ninguna tenía respuesta.",
        },
      ],
      approach: [
        {
          title: { en: "Talking is the interface", es: "Hablar es la interfaz" },
          body: {
            en: "Product meetings and walkthroughs are transcribed. Claude, connected to Jira and Confluence over MCP, turns them into tickets, and every open question becomes a decision ticket. 94 of the first 233 tickets came straight from meetings, recordings or automated follow-up.",
            es: "Las reuniones de producto y los recorridos se transcriben. Claude, conectado a Jira y Confluence por MCP, los convierte en tickets, y cada pregunta abierta se vuelve un ticket de decisión. 94 de los primeros 233 tickets salieron directo de reuniones, grabaciones o seguimiento automático.",
          },
        },
        {
          title: { en: "One place for every decision", es: "Un solo lugar para cada decisión" },
          body: {
            en: "50 meeting decisions logged with dates, 48 decision tickets, and a single page of service rules that is updated after every one. Reversals stay in the log instead of disappearing.",
            es: "50 decisiones de reunión registradas con fecha, 48 tickets de decisión y una sola página de reglas del servicio que se actualiza después de cada una. Los cambios de opinión se quedan en el registro; no desaparecen.",
          },
        },
        {
          title: { en: "Every option has a price", es: "Cada opción tiene su precio" },
          body: {
            en: "Each architecture decision lists its alternatives and what it costs per month, so people who don't code can make the call. Critical messages go over WhatsApp because SMS priced 10 to 20 times higher, and the pilot is built to run inside the cloud's free tier.",
            es: "Cada decisión de arquitectura trae sus alternativas y lo que cuesta al mes, para que quien no programa pueda decidir. Los mensajes críticos van por WhatsApp porque el SMS costaba de 10 a 20 veces más, y el piloto está hecho para correr dentro de la capa gratuita de la nube.",
          },
        },
        {
          title: { en: "Design and code move together", es: "Diseño y código avanzan juntos" },
          body: {
            en: "About 112 screens designed in Figma, each paired with an app ticket. Continuous integration refuses a pull request without its ticket and runs lint, types, tests, end-to-end checks and secret scanning, and only changed services deploy.",
            es: "Cerca de 112 pantallas diseñadas en Figma, cada una con su ticket en la app. La integración continua rechaza un pull request sin ticket y corre lint, tipos, pruebas, pruebas de punta a punta y revisión de secretos; solo se despliegan los servicios que cambiaron.",
          },
        },
        {
          title: { en: "Private by design", es: "Privacidad desde el diseño" },
          body: {
            en: "Card data never touches our servers, a customer's exact address is shared only after a booking is confirmed, events between services carry IDs and never personal data, and the AI assistant redacts personal details before a model sees anything.",
            es: "Los datos de la tarjeta nunca tocan nuestros servidores, la dirección exacta del cliente se comparte solo cuando la cita queda confirmada, los eventos entre servicios llevan identificadores y nunca datos personales, y el asistente de IA quita los datos personales antes de que un modelo vea algo.",
          },
        },
      ],
      timeline: [
        { date: { en: "Sep 21", es: "21 sep" }, event: { en: "First product meeting", es: "Primera reunión de producto" } },
        {
          date: { en: "Oct 6", es: "6 oct" },
          event: {
            en: "Backlog and product documentation set up from the meetings so far",
            es: "Backlog y documentación del producto armados con las reuniones hasta ese día",
          },
        },
        {
          date: { en: "Oct 12–13", es: "12–13 oct" },
          event: {
            en: "Prototype ported to a native Expo app; first ten architecture decisions made",
            es: "Prototipo pasado a una app nativa en Expo; primeras diez decisiones de arquitectura",
          },
        },
        {
          date: { en: "Oct 27", es: "27 oct" },
          event: {
            en: "Backend services scaffolded and the architecture published",
            es: "Servicios del backend creados y arquitectura publicada",
          },
        },
        {
          date: { en: "Nov 15", es: "15 nov" },
          event: {
            en: "Backend working end to end, app connected, first Android build on the team's phones",
            es: "Backend funcionando de punta a punta, app conectada y primer build de Android en los teléfonos del equipo",
          },
        },
        {
          date: { en: "Nov 18", es: "18 nov" },
          event: {
            en: "Every merge deploys the changed services to the development environment",
            es: "Cada merge despliega los servicios que cambiaron al ambiente de desarrollo",
          },
        },
        {
          date: { en: "Nov 26–29", es: "26–29 nov" },
          event: {
            en: "First QA round on Android and on iOS through TestFlight",
            es: "Primera ronda de QA en Android y en iOS por TestFlight",
          },
        },
      ],
      results: [
        {
          value: { en: "10 wks", es: "10 sem" },
          label: { en: "First meeting to QA builds on iOS and Android", es: "De la primera reunión a builds de QA en iOS y Android" },
        },
        { value: "233", label: { en: "Tickets, 142 done in the first 7 weeks", es: "Tickets, 142 cerrados en las primeras 7 semanas" } },
        {
          value: "40%",
          label: { en: "Of the backlog written from conversations and follow-up", es: "Del backlog escrito a partir de conversaciones y seguimiento" },
        },
        { value: "19", label: { en: "Architecture decisions, each dated and priced", es: "Decisiones de arquitectura, cada una con fecha y costo" } },
        { value: "42", label: { en: "App screens built", es: "Pantallas de la app construidas" } },
        { value: "66", label: { en: "API operations across 4 services", es: "Operaciones de API en 4 servicios" } },
      ],
      gallery: [
        yaquedoScreen("customer-home", {
          en: "Customer home with nine specialties and a service in progress",
          es: "Inicio del cliente con nueve especialidades y un servicio en curso",
        }),
        yaquedoScreen("customer-ai-assistant", {
          en: "The AI diagnosis assistant in conversation with a customer",
          es: "El asistente de diagnóstico con IA en conversación con un cliente",
        }),
        yaquedoScreen("customer-tracking", {
          en: "A technician on the way, with the visit's status steps",
          es: "Un técnico en camino, con los pasos de la visita",
        }),
        yaquedoScreen(
          "technician-board",
          {
            en: "The technician's board: earnings, next visit and matched jobs",
            es: "Tablero del técnico: ganancias, próxima visita y trabajos sugeridos",
          },
          2282
        ),
        yaquedoScreen("technician-ai-scheduling-chat", {
          en: "An AI assistant scheduling visits for a technician in chat",
          es: "Un asistente de IA agenda visitas para un técnico por chat",
        }),
        yaquedoScreen(
          "technician-onboarding-level",
          {
            en: "Technician onboarding, step three of six: their skill level",
            es: "Registro del técnico, paso tres de seis: su nivel",
          },
          1992
        ),
      ],
      rough: [
        {
          en: "YaQuedó is in development: QA builds only, no store release yet, and payments run in test mode.",
          es: "YaQuedó está en desarrollo: solo hay builds de QA, todavía no está en las tiendas y los pagos corren en modo de prueba.",
        },
        { en: "Names in these screens are sample data.", es: "Los nombres en estas pantallas son datos de ejemplo." },
      ],
      fullStory: {
        label: {
          en: "How the workflow behind it works",
          es: `Cómo funciona el flujo de trabajo detrás${ARTICLE_NOTE}`,
        },
        href: "https://www.nthchild.one/writing/conversation-in-code-out",
      },
    },
  },
  {
    slug: "boletify",
    name: "Boletify",
    kind: {
      en: "Ticketing · Live music in Mexico City",
      es: "Boletos · Música en vivo en la Ciudad de México",
    },
    status: "Beta",
    oneLiner: {
      en: "Ticketing for Mexico City's independent live-music scene: all-in prices, card checkout, QR tickets and door check-in.",
      es: "Boletos para la escena independiente de música en vivo de la Ciudad de México: precio final desde el inicio, pago con tarjeta, boletos con QR y check-in en la puerta.",
    },
    built: [
      {
        en: "A Turborepo monorepo with a Next.js web app, an Expo app, shared API and database packages, and a cross-platform UI kit.",
        es: "Un monorepo de Turborepo con una app web en Next.js, una app en Expo, paquetes compartidos de API y base de datos, y un kit de interfaz para web y móvil.",
      },
      {
        en: "Card checkout with 30-minute ticket holds, protection against overselling, and a webhook that verifies every payment event.",
        es: "Pago con tarjeta con apartado de boletos por 30 minutos, protección contra sobreventa y un webhook que verifica cada evento de pago.",
      },
      {
        en: "Signed QR tickets that can only get in once, even when two doors scan the same ticket at the same moment.",
        es: "Boletos con QR firmado que solo entran una vez, aunque dos puertas escaneen el mismo boleto al mismo tiempo.",
      },
      {
        en: "Organizer tools to publish events with ticket tiers and promo codes, follow sales, export buyers and check people in from the browser.",
        es: "Herramientas para organizadores: publicar eventos con tipos de boleto y códigos de promoción, seguir las ventas, exportar compradores y hacer check-in desde el navegador.",
      },
    ],
    numbers: [
      { value: "24", label: { en: "Pages", es: "Páginas" } },
      { value: "24", label: { en: "API routes", es: "Rutas de API" } },
      { value: "73", label: { en: "Unit tests", es: "Pruebas unitarias" } },
    ],
    stack: ["Next.js", "Expo", "tRPC", "Drizzle", "Postgres", "Stripe"],
    visual: {
      type: "wide",
      image: {
        src: "/work/boletify.png",
        alt: {
          en: "Boletify's buyer home featuring a made-up indie rock night with its all-in price",
          es: "Inicio del comprador en Boletify con una noche de indie rock inventada y su precio final",
        },
        width: 1440,
        height: 900,
      },
    },
    links: [],
    featured: true,
  },
  {
    slug: "wallet-pass-renderer",
    name: "Wallet Pass Renderer",
    kind: {
      en: "Developer tool · Apple Wallet",
      es: "Herramienta para desarrolladores · Apple Wallet",
    },
    status: "Live",
    oneLiner: {
      en: "A browser-only previewer that draws classic Apple Wallet passes the way an iPhone does.",
      es: "Un previsualizador que corre solo en el navegador y dibuja los pases clásicos de Apple Wallet como lo hace un iPhone.",
    },
    built: [
      {
        en: "A port of PassKit's field layout (wrapping, shrinking, the header box), checked against PassKit itself in the iOS Simulator with a Swift probe.",
        es: "Un port del acomodo de campos de PassKit (saltos de línea, reducción de texto, la caja del encabezado), comparado contra PassKit en el simulador de iOS con una sonda en Swift.",
      },
      {
        en: "All eight Apple barcode formats, with dates, numbers and currency formatted exactly as iOS formats them.",
        es: "Los ocho formatos de código de barras de Apple, con fechas, números y moneda formateados exactamente como en iOS.",
      },
      {
        en: "Opens a .pkpass or builds one in a form with a live preview. Nothing is uploaded: share links keep the pass in the URL.",
        es: "Abre un .pkpass o arma uno en un formulario con vista previa en vivo. No se sube nada: los enlaces para compartir llevan el pase en la URL.",
      },
    ],
    numbers: [
      { value: "85/86", label: { en: "Test passes within 0.7 pt of PassKit", es: "Pases de prueba a menos de 0.7 pt de PassKit" } },
      { value: "~40k", label: { en: "Layout variants stress-tested", es: "Variantes de diseño puestas a prueba" } },
      { value: "5", label: { en: "Pass styles", es: "Estilos de pase" } },
    ],
    stack: ["React 19", "TypeScript", "Vite", "Swift"],
    visual: {
      type: "wide",
      image: {
        src: "/work/wallet-pass-renderer.png",
        alt: {
          en: "Wallet Pass Renderer configuring an event ticket next to its live preview",
          es: "Wallet Pass Renderer configurando un boleto de evento junto a su vista previa",
        },
        width: 1440,
        height: 900,
      },
    },
    links: [
      { label: { en: "Open it", es: "Abrirlo" }, href: "https://walletpass-renderer.vercel.app" },
      { label: { en: "Code", es: "Código" }, href: "https://github.com/nthchild2/walletpass-renderer" },
    ],
    featured: true,
  },
  {
    slug: "react-native-bright-zone",
    name: "react-native-bright-zone",
    kind: {
      en: "Open-source package · React Native",
      es: "Paquete de código abierto · React Native",
    },
    status: "Live",
    oneLiner: {
      en: "An npm package that raises the screen brightness while a QR code, barcode or pass is showing, and puts it back afterwards.",
      es: "Un paquete de npm que sube el brillo de la pantalla mientras se muestra un código QR, un código de barras o un pase, y lo regresa después.",
    },
    built: [
      {
        en: "A hook, a wrapper view and a QR code component for React Native and Expo. The brightness comes back when the screen loses focus, when the component goes away and while the app is in the background.",
        es: "Un hook, una vista envolvente y un componente de código QR para React Native y Expo. El brillo regresa cuando la pantalla pierde el foco, cuando el componente se va y mientras la app está en segundo plano.",
      },
      {
        en: "The rules for when to raise and when to restore are kept apart from the device, so they are tested directly. Two codes on screen share one request, and the screen is never made dimmer than the user had it.",
        es: "Las reglas de cuándo subir y cuándo regresar el brillo están separadas del dispositivo, así que se prueban directamente. Dos códigos en pantalla comparten una sola petición, y la pantalla nunca queda más oscura de como la tenía el usuario.",
      },
      {
        en: "The device layer is replaceable. Apps that do not use Expo plug in their own brightness library through two small interfaces.",
        es: "La capa del dispositivo se puede sustituir. Las apps que no usan Expo conectan su propia librería de brillo con dos interfaces pequeñas.",
      },
    ],
    numbers: [
      { value: "46", label: { en: "Automated tests", es: "Pruebas automáticas" } },
      { value: "4", label: { en: "Entry points, each with its own optional dependency", es: "Entradas, cada una con su dependencia opcional" } },
      { value: "22 kB", label: { en: "Package size on npm", es: "Tamaño del paquete en npm" } },
    ],
    stack: ["React Native", "Expo", "TypeScript"],
    visual: {
      type: "type",
      label: "<BrightQRCode />",
      caption: { en: "Bright while it shows · Restored when it doesn't", es: "Brillante mientras se ve · Restaurado al salir" },
    },
    links: [
      { label: { en: "On npm", es: "En npm" }, href: "https://www.npmjs.com/package/react-native-bright-zone" },
      { label: { en: "Code", es: "Código" }, href: "https://github.com/nthchild2/react-native-bright-zone" },
    ],
  },
  {
    slug: "mapa-colonias",
    name: { en: "Mexico City colonias map", es: "Mapa de colonias de la CDMX" },
    kind: {
      en: "Open-data map · Mexico City",
      es: "Mapa con datos abiertos · Ciudad de México",
    },
    status: "Live",
    oneLiner: {
      en: "An interactive map comparing about 1,500 Mexico City colonias on estimated rent, crime reports and buildings.",
      es: "Un mapa interactivo que compara cerca de 1,500 colonias de la Ciudad de México por renta estimada, denuncias de delitos y edificios.",
    },
    built: [
      {
        en: "About 26 hours from the first prompt to a public, bilingual map.",
        es: "Unas 26 horas del primer prompt a un mapa público en dos idiomas.",
      },
      {
        en: "A rent model built from open data: official averages set each borough's level, and listing data sets the differences inside it.",
        es: "Un modelo de renta hecho con datos abiertos: los promedios oficiales fijan el nivel de cada alcaldía y los anuncios marcan las diferencias dentro de ella.",
      },
      {
        en: "Five attempts scored against reference figures kept out of the model, taking the typical error from 35–72% to 12–34%.",
        es: "Cinco intentos calificados contra cifras de referencia que el modelo nunca vio; el error típico bajó de 35–72% a 12–34%.",
      },
    ],
    numbers: [
      { value: "26 h", label: { en: "First prompt to live", es: "Del primer prompt a estar en línea" } },
      { value: "1,462", label: { en: "Colonias with a rent estimate", es: "Colonias con renta estimada" } },
      { value: "12–34%", label: { en: "Typical error, down from 35–72%", es: "Error típico; antes 35–72%" } },
    ],
    stack: ["MapLibre GL", "WebGL", "Python", "scikit-learn"],
    visual: {
      type: "wide",
      image: {
        src: "/work/mapa-colonias.png",
        alt: {
          en: "Map of Mexico City's colonias shaded by estimated monthly rent",
          es: "Mapa de las colonias de la Ciudad de México coloreadas por renta mensual estimada",
        },
        width: 2400,
        height: 1520,
        position: "85% 40%",
      },
    },
    links: [
      {
        label: { en: "Open the map", es: "Abrir el mapa" },
        href: { en: "https://mapa-colonias-cdmx.vercel.app/en/", es: "https://mapa-colonias-cdmx.vercel.app/" },
      },
    ],
    caseStudy: {
      headline: {
        en: "Free official data put the typical rent far from what people actually pay. In about 26 hours it became a public map that closes most of that gap, and says how far off it still is.",
        es: "Los datos oficiales y gratuitos ponían la renta típica lejos de lo que la gente paga. En unas 26 horas se volvió un mapa público que cierra casi toda esa diferencia, y que dice cuánto le falta.",
      },
      challenge: [
        {
          en: "Mexico City publishes careful, free figures on rent, but they describe what households report paying, not what a flat costs today. A first model built only on them was honest and useless: it put most colonias in the same narrow band.",
          es: "La Ciudad de México publica cifras de renta cuidadosas y gratuitas, pero describen lo que los hogares dicen pagar, no lo que cuesta hoy un departamento. Un primer modelo hecho solo con ellas fue honesto e inútil: puso casi todas las colonias en la misma franja angosta.",
        },
        {
          en: "The goal was a map anyone could open to compare colonias on rent, crime reports, buildings and street life, in Spanish and English, without hiding how good each estimate is.",
          es: "La meta era un mapa que cualquiera pudiera abrir para comparar colonias por renta, denuncias de delitos, edificios y vida de calle, en español y en inglés, sin esconder qué tan buena es cada estimación.",
        },
      ],
      approach: [
        {
          title: { en: "Start from sources that already exist", es: "Empezar con fuentes que ya existen" },
          body: {
            en: "Official borough averages set each borough's level and public listing data sets the differences inside it: 13,333 listings, 163 monthly quotes and official figures for 7 boroughs.",
            es: "Los promedios oficiales por alcaldía fijan el nivel de cada una y los anuncios públicos marcan las diferencias dentro de ella: 13,333 anuncios, 163 cotizaciones mensuales y cifras oficiales de 7 alcaldías.",
          },
        },
        {
          title: {
            en: "Score every attempt against figures the model never saw",
            es: "Calificar cada intento contra cifras que el modelo nunca vio",
          },
          body: {
            en: "Five model versions, each measured against reference figures held out of training. The typical error fell from 35–72% to 12–34%, and every colonia shows a range, not a single number.",
            es: "Cinco versiones del modelo, cada una medida contra cifras de referencia que se dejaron fuera del entrenamiento. El error típico bajó de 35–72% a 12–34%, y cada colonia muestra un rango, no un solo número.",
          },
        },
        {
          title: { en: "Measure, change, measure again", es: "Medir, cambiar, volver a medir" },
          body: {
            en: "The map itself was tuned the same way: label recalculations per camera orbit fell from 665 to 11, and the worst frame from 174 ms to 12 ms.",
            es: "El mapa se afinó igual: los recálculos de etiquetas por giro de cámara bajaron de 665 a 11, y el peor cuadro de 174 ms a 12 ms.",
          },
        },
        {
          title: { en: "Publish only what should be public", es: "Publicar solo lo que debe ser público" },
          body: {
            en: "An allow-list decides what reaches the repository, the site is deployed from a clean rebuild that comes out byte-identical, and 14 paths that shouldn't exist all return 404.",
            es: "Una lista de permitidos decide qué llega al repositorio, el sitio se despliega desde una reconstrucción limpia que sale idéntica byte por byte, y 14 rutas que no deberían existir responden 404.",
          },
        },
      ],
      results: [
        { value: "26 h", label: { en: "First prompt to a live map", es: "Del primer prompt a un mapa en línea" } },
        { value: "1,521", label: { en: "Colonias mapped", es: "Colonias en el mapa" } },
        { value: "1,462", label: { en: "With a rent estimate", es: "Con renta estimada" } },
        { value: "12–34%", label: { en: "Typical error, down from 35–72%", es: "Error típico; antes 35–72%" } },
        { value: "174 → 12 ms", label: { en: "Worst frame while orbiting", es: "Peor cuadro al girar la cámara" } },
        { value: "2", label: { en: "Languages, Spanish and English", es: "Idiomas: español e inglés" } },
      ],
      gallery: [
        {
          src: "/work/mapa-colonias.png",
          alt: {
            en: "Estimated monthly rent by colonia across Mexico City",
            es: "Renta mensual estimada por colonia en la Ciudad de México",
          },
          width: 2400,
          height: 1520,
        },
      ],
      rough: [
        {
          en: "Rents are estimates with a range, not listings, and the map says so on every colonia.",
          es: "Las rentas son estimaciones con un rango, no anuncios, y el mapa lo dice en cada colonia.",
        },
      ],
      fullStory: {
        label: { en: "The full story of the model", es: `La historia completa del modelo${ARTICLE_NOTE}` },
        href: "https://www.nthchild.one/writing/mexico-city-rent-map-open-data",
      },
    },
  },
  {
    slug: "bitacora",
    name: "Bitácora",
    kind: { en: "Private health record", es: "Expediente de salud privado" },
    status: "Internal",
    oneLiner: {
      en: "A local-first health record: original files rebuilt into one SQLite vault, read by an app that cannot write to it.",
      es: "Un expediente de salud que vive en tu computadora: los archivos originales se reconstruyen en una sola base SQLite, y la app que la lee no puede modificarla.",
    },
    built: [
      {
        en: "28 sources and 26,956 original files frozen in checksummed archives and rebuilt into one database of 10.4 million rows.",
        es: "28 fuentes y 26,956 archivos originales congelados en archivos con suma de verificación, reconstruidos en una base de 10.4 millones de filas.",
      },
      {
        en: "Every fact keeps the exact quote it came from: 569 of 569 were found word for word in their document.",
        es: "Cada dato conserva la cita exacta de donde salió: 569 de 569 se encontraron palabra por palabra en su documento.",
      },
      {
        en: "A working app in six days and 32 commits, and later a refactor into a shared kit proven identical screen by screen.",
        es: "Una app funcionando en seis días y 32 commits, y después una refactorización a un kit compartido que se probó idéntica pantalla por pantalla.",
      },
    ],
    numbers: [
      { value: "28", label: { en: "Sources", es: "Fuentes" } },
      { value: "10.4M", label: { en: "Rows", es: "Filas" } },
      { value: "569/569", label: { en: "Facts verified word for word", es: "Datos verificados palabra por palabra" } },
    ],
    stack: ["Python", "SQLite", "Swift", "Node", "React"],
    visual: {
      type: "wide",
      image: {
        src: "/work/bitacora.jpg",
        alt: {
          en: "The Bitácora design in its light and dark themes, shown with made-up data",
          es: "El diseño de Bitácora en sus temas claro y oscuro, con datos inventados",
        },
        width: 2416,
        height: 1684,
      },
    },
    links: [],
    caseStudy: {
      headline: {
        en: "Records scattered across phone exports, lab PDFs, scans and a drawer of paper, rebuilt into one private record that can be checked fact by fact.",
        es: "Registros regados entre exportaciones del teléfono, PDF de laboratorio, estudios de imagen y un cajón de papeles, reconstruidos en un solo expediente privado que se puede comprobar dato por dato.",
      },
      challenge: [
        {
          en: "One person's health history lived in 28 places: device exports, memory cards, lab reports, imaging studies, photographed paper and notes. None of them agreed on format, and some disagreed on facts.",
          es: "La historia de salud de una persona vivía en 28 lugares: exportaciones de dispositivos, tarjetas de memoria, reportes de laboratorio, estudios de imagen, papeles fotografiados y notas. Ninguno coincidía en formato, y algunos no coincidían en los hechos.",
        },
        {
          en: "The record had to last decades, survive any one app or vendor, and be trustworthy enough to take to a doctor, without putting the data anywhere it shouldn't be.",
          es: "El expediente tenía que durar décadas, sobrevivir a cualquier app o proveedor y ser lo bastante confiable para llevarlo al médico, sin poner los datos donde no deben estar.",
        },
      ],
      approach: [
        {
          title: { en: "Originals stay frozen", es: "Los originales se quedan congelados" },
          body: {
            en: "26,956 original files sit in checksummed, read-only archives. The database is never edited by hand: a pipeline rebuilds it from the originals in stages, one per source, and rolls back a failed import.",
            es: "26,956 archivos originales están en archivos de solo lectura con suma de verificación. La base nunca se edita a mano: un pipeline la reconstruye desde los originales por etapas, una por fuente, y revierte una importación que falla.",
          },
        },
        {
          title: { en: "Every fact cites its source", es: "Cada dato cita su fuente" },
          body: {
            en: "Each extracted fact keeps the exact quote it came from and counts as verified only when that quote is found in its document. 21 conflicts between documents and what the person said were logged: 19 settled, 2 left open on purpose.",
            es: "Cada dato extraído conserva la cita exacta de donde salió y cuenta como verificado solo si esa cita aparece en su documento. Se registraron 21 conflictos entre los documentos y lo que la persona dijo: 19 resueltos y 2 abiertos a propósito.",
          },
        },
        {
          title: { en: "An app that can't change the record", es: "Una app que no puede cambiar el expediente" },
          body: {
            en: "The viewer runs only on the owner's computer, answers read-only requests and opens the vault read-only. Changes go through the pipeline, never through the app.",
            es: "El visor corre solo en la computadora del dueño, responde solo lecturas y abre la base en modo de solo lectura. Los cambios pasan por el pipeline, nunca por la app.",
          },
        },
        {
          title: { en: "Refactor with proof", es: "Refactorizar con pruebas" },
          body: {
            en: "Moving the shared parts into a design and server kit removed 1,697 lines. 132 of 132 screen snapshots and 84 of 84 API responses came out identical, and the comparison caught a 0.008 px shift and fonts that had silently stopped loading.",
            es: "Mover las partes compartidas a un kit de diseño y servidor quitó 1,697 líneas. 132 de 132 capturas de pantalla y 84 de 84 respuestas de la API salieron idénticas, y la comparación detectó un corrimiento de 0.008 px y unas fuentes que habían dejado de cargar sin avisar.",
          },
        },
        {
          title: { en: "Check against something we didn't build", es: "Comparar contra algo que no construimos" },
          body: {
            en: "Before acting on one of its own charts, the same raw files were loaded into an independent open-source tool. Record counts matched exactly, the chart turned out to draw the wrong one of two similar fields, and after the fix both tools agreed.",
            es: "Antes de actuar con base en una de sus propias gráficas, los mismos archivos se cargaron en una herramienta independiente de código abierto. Los conteos coincidieron exactos, resultó que la gráfica dibujaba el campo equivocado de dos parecidos y, tras la corrección, las dos herramientas coincidieron.",
          },
        },
      ],
      results: [
        { value: "28", label: { en: "Sources in one record", es: "Fuentes en un solo expediente" } },
        { value: "10.4M", label: { en: "Rows rebuilt from the originals", es: "Filas reconstruidas desde los originales" } },
        {
          value: "569/569",
          label: { en: "Facts found word for word in their source", es: "Datos encontrados palabra por palabra en su fuente" },
        },
        {
          value: { en: "6 days", es: "6 días" },
          label: { en: "To a first working app, in 32 commits", es: "Para una primera app funcionando, en 32 commits" },
        },
        { value: "132/132", label: { en: "Screens identical after the refactor", es: "Pantallas idénticas tras la refactorización" } },
        {
          value: "84/84",
          label: { en: "API responses identical after the refactor", es: "Respuestas de la API idénticas tras la refactorización" },
        },
      ],
      gallery: [
        {
          src: "/work/bitacora.jpg",
          alt: {
            en: "The Bitácora design system in light and dark, shown with made-up data",
            es: "El sistema de diseño de Bitácora en claro y oscuro, con datos inventados",
          },
          width: 2416,
          height: 1684,
        },
      ],
      rough: [
        {
          en: "Bitácora is a private, single-user tool and isn't distributed. Its screens here use made-up data.",
          es: "Bitácora es una herramienta privada, para una sola persona, y no se distribuye. Sus pantallas aquí usan datos inventados.",
        },
      ],
      fullStory: {
        label: { en: "How the record was built", es: `Cómo se construyó el expediente${ARTICLE_NOTE}` },
        href: "https://www.nthchild.one/writing/private-health-record-vault",
      },
    },
  },
  {
    slug: "sat-cfdi",
    name: "sat-cfdi",
    kind: { en: "Mexican e-invoicing", es: "Facturación electrónica en México" },
    status: "In development",
    oneLiner: {
      en: "A TypeScript library and local app that issue, stamp and cancel Mexican CFDI 4.0 invoices.",
      es: "Una librería en TypeScript y una app local que emiten, timbran y cancelan facturas CFDI 4.0.",
    },
    built: [
      {
        en: "A TypeScript port of python-satcfdi: the CFDI 4.0 builder, Pagos 2.0, SAT authentication, status queries and bulk download.",
        es: "Un port a TypeScript de python-satcfdi: el generador de CFDI 4.0, Pagos 2.0, autenticación con el SAT, consultas de estatus y descarga masiva.",
      },
      {
        en: "Hand-written XML canonicalization for signed cancellations, with no added dependency.",
        es: "Canonicalización de XML escrita a mano para las cancelaciones firmadas, sin agregar dependencias.",
      },
      {
        en: "A local app that stamps through a PAC, prints the PDF with the SAT verification QR and emails it. Tested on sandbox data only.",
        es: "Una app local que timbra con un PAC, imprime el PDF con el QR de verificación del SAT y lo manda por correo. Probada solo con datos de prueba.",
      },
    ],
    numbers: [
      { value: "414", label: { en: "Tests passing", es: "Pruebas que pasan" } },
      { value: "31", label: { en: "Recorded decisions", es: "Decisiones registradas" } },
    ],
    stack: ["TypeScript", "Node", "SQLite", "pdf-lib"],
    visual: {
      type: "type",
      label: "CFDI 4.0",
      caption: { en: "Issue · Stamp · Cancel", es: "Emitir · Timbrar · Cancelar" },
    },
    links: [],
  },
];

/** Slugs of the projects that have a case study page, for static generation. */
export const caseStudySlugs = projects.filter((p) => p.caseStudy).map((p) => p.slug);

export const getWork = (lang: Locale): WorkProject[] => resolve(projects, lang);
export const getFeaturedWork = (lang: Locale) => getWork(lang).filter((p) => p.featured);
export const findWork = (lang: Locale, slug: string) => getWork(lang).find((p) => p.slug === slug);
