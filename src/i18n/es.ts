import type { Dictionary } from "./en";

/** Spanish copy (Mexico, "tú"). Same shape as en.ts. */
export const es: Dictionary = {
  meta: {
    siteTitle: "Obelisk Software",
    siteDescription:
      "Un estudio de producto con IA en la Ciudad de México. Tu equipo habla, nosotros entregamos el software: sprints de producto, flujos de trabajo con IA, productos de datos y verificación.",
    ogDescription:
      "Tu equipo habla. Nosotros entregamos el software. Un estudio de producto con IA en la Ciudad de México.",
    work: {
      title: "Proyectos — Obelisk Software",
      description:
        "Un marketplace de servicios del hogar, una plataforma de boletos, un previsualizador de pases de Apple Wallet, un mapa de rentas de la CDMX con datos abiertos, un expediente de salud privado y facturación electrónica, con los números de cada uno.",
    },
    services: {
      title: "Servicios — Obelisk Software",
      description:
        "Sprints de producto, flujos de trabajo con IA, productos de datos y verificación. Cada uno respaldado por un producto que construimos.",
    },
    about: {
      title: "Nosotros — Obelisk Software",
      description:
        "Un estudio de producto con IA en la Ciudad de México, fundado en 2026. Primero construimos nuestros propios productos y vendemos lo que nos enseñaron.",
    },
    contact: {
      title: "Contacto — Obelisk Software",
      description:
        "Cuéntanos qué estás construyendo. Te respondemos en un día hábil y te decimos con honestidad si podemos ayudar.",
    },
  },
  nav: {
    work: "Proyectos",
    services: "Servicios",
    about: "Nosotros",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    otherLanguage: "English",
    otherLanguageLabel: "View this site in English",
  },
  common: {
    letsTalk: "Hablemos",
    getInTouch: "Escríbenos",
    bookCall: "Agenda una llamada",
    readCaseStudy: "Leer el caso",
    allWork: "Todos los proyectos",
  },
  status: {
    Live: "En línea",
    Beta: "Beta",
    "In development": "En desarrollo",
    Internal: "Interno",
  },
  home: {
    kicker: "Estudio de producto con IA · Ciudad de México",
    h1a: "Tu equipo habla.",
    h1b: "Nosotros entregamos el software.",
    lead: "Las decisiones que se toman hablando se vuelven tickets, una arquitectura con costos y apps que funcionan, documentadas en el camino y comprobadas antes de llegar a ti. Los agentes de IA escriben; las personas deciden.",
    seeWork: "Ver proyectos",
    proof: [
      { value: "10 semanas", label: "De la primera reunión a builds de QA en iOS y Android", project: "YaQuedó", href: "/work/yaquedo" },
      { value: "26 horas", label: "Del primer prompt a un mapa público en línea", project: "Mapa de colonias", href: "/work/mapa-colonias" },
      { value: "6 días", label: "De 28 fuentes de datos a una app funcionando", project: "Bitácora", href: "/work/bitacora" },
      { value: "40%", label: "De un backlog de producto escrito desde reuniones", project: "YaQuedó", href: "/work/yaquedo" },
    ],
    marquee: ["Hablar", "Decidir", "Costear", "Construir", "Verificar", "Entregar"],
    work: {
      kicker: "Proyectos destacados",
      title: "Lo que hemos construido",
      subtitle:
        "Un marketplace en QA en iOS y Android, una plataforma de boletos en beta y una herramienta para desarrolladores que dibuja igual que Apple.",
    },
    method: {
      kicker: "Cómo trabajamos",
      title: "Los agentes escriben. Las personas deciden.",
      subtitle: "Los mismos seis hábitos detrás de cada proyecto de este sitio. Cada uno con su prueba.",
    },
    services: {
      kicker: "Qué hacemos",
      title: "Cuatro formas de trabajar juntos",
      subtitle: "Cada una es algo que ya hicimos, primero para nosotros.",
      more: "Ver los servicios a detalle",
    },
    cta: {
      kicker: "¿Listo?",
      title: "Cuéntanos qué estás construyendo.",
      body: "Te decimos de frente si somos los indicados, qué haría falta y cuánto costaría operarlo. Si no lo somos, te recomendamos a alguien mejor.",
    },
  },
  workPage: {
    kicker: "Proyectos",
    title: "Lo que hemos construido",
    subtitle:
      "Nuestros propios productos, en el mercado y en desarrollo, y las herramientas que hacemos para trabajar más rápido. Cada número de esta página sale del proyecto mismo: su repositorio, sus tickets o su artículo publicado.",
    cta: "¿Tienes algo así en mente?",
  },
  caseStudy: {
    challenge: "El reto",
    approach: "Cómo trabajamos",
    timeline: "Línea de tiempo",
    builtWith: "Hecho con",
    rough: "Lo que falta",
    cta: "¿Quieres esto para tu equipo?",
  },
  servicesPage: {
    kicker: "Servicios",
    title: "Lo que podemos hacer por ti",
    subtitle:
      "Cuatro ofertas, cada una algo que ya entregamos. Cada tarjeta enlaza al proyecto que lo prueba.",
    forLabel: "Para",
    included: "Qué incluye",
    endWith: "Al final tienes",
    proof: "Prueba",
    engagement: {
      kicker: "Proyectos con clientes",
      title: "Cómo es trabajar con nosotros",
      items: [
        {
          title: "Alcance fijo y por escrito",
          body: "Cada proyecto empieza con un alcance y un registro de decisiones que puedes leer. Cuando algo cambia, el registro dice qué, cuándo y por qué.",
        },
        {
          title: "Con costo de operación, no solo de construcción",
          body: "Ves lo que cuesta cada opción al mes antes de elegir, y diseñamos para que cueste casi nada hasta que haya tráfico real.",
        },
        {
          title: "Todo es tuyo",
          body: "Código, diseños, tickets y documentación viven en tus cuentas desde el primer día. Cualquier ingeniero o agente de código puede seguir donde nos quedamos.",
        },
        {
          title: "Español e inglés",
          body: "Trabajamos desde la Ciudad de México, en los dos idiomas, en el mismo horario que Estados Unidos.",
        },
      ],
    },
    cta: {
      kicker: "Empieza aquí",
      title: "¿No sabes cuál te queda?",
      body: "Cuéntanos qué quieres lograr. Te decimos cuál de estas es, o si no es ninguna.",
    },
  },
  about: {
    kicker: "Nosotros",
    title: "Primero construimos nuestros propios productos.",
    subtitle:
      "Obelisk Software es un estudio de producto con IA en la Ciudad de México, fundado en 2026. Todo lo que vendemos ya lo hicimos para nosotros.",
    storyLabel: "La historia",
    story1:
      "Obelisk empezó con un producto, no con un discurso de ventas. YaQuedó, un marketplace que le lleva trabajo a los técnicos de reparación del hogar en México, se construyó con un equipo que conoce el mercado y la ley y que en su mayoría no programa. Para que funcionara, convertimos las reuniones en la interfaz: agentes de IA conectados a Jira, Confluence y Figma tomaron las notas, abrieron los tickets y guardaron las decisiones, y diez semanas después de la primera reunión la app estaba en QA en iOS y Android.",
    story2Before:
      "Con la misma forma de trabajar hicimos una plataforma de boletos, una herramienta para desarrolladores que dibuja igual que Apple, un mapa público de rentas de la Ciudad de México en unas 26 horas y un expediente privado que reconstruye 28 fuentes en una base que se puede comprobar dato por dato. Esos proyectos están en nuestra ",
    story2Link: "página de proyectos",
    story2After: ", con sus números.",
    story3:
      "El nombre es a propósito. Un obelisco es preciso, duradero y está hecho para durar más que todo lo que lo rodea. Ese es el estándar que le pedimos al trabajo.",
    whoLabel: "Con quién trabajas",
    who1: "Obelisk fue fundado por Carlos Cortes, ingeniero de producto con más de nueve años construyendo apps móviles y web para empresas como Nestlé Purina, DreamBox Learning y Banco PagaTodo, de fintech a educación y apps de consumo.",
    who2: "Hablas con la persona que hace el trabajo. Los agentes de IA redactan, así que un equipo pequeño cubre producto, diseño, móvil, backend y datos, y nunca te pasan con alguien que no conoces.",
    who3: "Trabajamos desde la Ciudad de México, en español y en inglés, en el mismo horario que Estados Unidos.",
    resume: "El currículum completo de Carlos (en inglés)",
    principles: {
      kicker: "Principios",
      title: "Cómo pensamos",
      items: [
        {
          title: "Hablar es la interfaz",
          body: "Una conversación que nadie anotó se pierde para siempre. Por eso cada reunión se transcribe y cada decisión queda en un ticket y en un registro.",
        },
        {
          title: "Cada opción tiene su precio",
          body: "La ingeniería debe estar en la mesa del negocio. Cuando una opción tiene un costo mensual, quienes deciden lo ven antes de decidir.",
        },
        {
          title: "Los agentes escriben, las personas deciden",
          body: "La IA redacta los tickets, documentos, pantallas y código. Una persona lo lee, rechaza la respuesta que solo es suficiente y se hace responsable.",
        },
        {
          title: "Lo que falta, se dice",
          body: "Cada proyecto termina con una lista de lo que sigue incompleto. Preferimos publicar la advertencia que un número que se ve mejor de lo que es.",
        },
      ],
    },
    stack: {
      kicker: "Tecnología",
      title: "Con qué están hechos nuestros productos",
      items: [
        { label: "IA", items: "Claude y MCP con Jira, Confluence, Figma y GitHub; Gemini en Vertex AI; los modelos de Apple que corren en el dispositivo" },
        { label: "Apps", items: "React Native y Expo, Next.js, React, TypeScript, Swift" },
        { label: "Backend y datos", items: "NestJS, Node, tRPC, Python, Postgres, Firestore, SQLite" },
        { label: "Nube y entrega", items: "Google Cloud Run, Pub/Sub, Vercel, GitHub Actions, EAS" },
      ],
    },
    cta: {
      kicker: "Trabaja con nosotros",
      title: "¿Crees que somos los indicados?",
      body: "Cuéntanos qué estás construyendo. Te decimos de frente si podemos ayudar.",
    },
  },
  contact: {
    kicker: "Contacto",
    title: "Hablemos.",
    subtitle: "Cuéntanos en qué estás trabajando. Te respondemos en un día hábil.",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo",
      emailPlaceholder: "tu@empresa.com",
      message: "Mensaje",
      messagePlaceholder: "Cuéntanos de tu proyecto...",
      send: "Enviar mensaje",
      sending: "Enviando...",
      sentTitle: "Mensaje enviado.",
      sentBody: "Te escribimos a",
      required: "Todos los campos son obligatorios.",
      notDelivered: "No pudimos enviar tu mensaje.",
      bookInstead: "Mejor agenda una llamada",
    },
    preferTalk: "¿Prefieres hablar?",
    expectLabel: "Qué esperar",
    expect: [
      "Respondemos en un día hábil.",
      "Te hacemos algunas preguntas puntuales sobre tu proyecto.",
      "Si podemos ayudar, te proponemos un alcance, un calendario y lo que cuesta operarlo.",
      "Si no podemos, te lo decimos y te recomendamos a alguien mejor.",
    ],
    whereLabel: "Dónde estamos",
    where: "En la Ciudad de México. Trabajamos en español y en inglés, en el mismo horario que Estados Unidos.",
  },
  notFound: {
    title: "Esta página no existe.",
    body: "Puede que se haya movido o que el enlace esté mal.",
    back: "Volver al inicio",
  },
  og: {
    tag: "ESTUDIO DE PRODUCTO CON IA · CDMX",
    line1: "Tu equipo habla.",
    line2: "Nosotros entregamos el software.",
    services: "Sprints de producto · Flujos con IA · Productos de datos · Verificación",
  },
};
