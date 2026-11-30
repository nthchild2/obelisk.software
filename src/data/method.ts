/**
 * How Obelisk works, as shown on the home page.
 * Each step is backed by something we did: the proof line says what and where.
 * Text is written once per language; use getMethod(lang).
 */
import { resolve, type L, type Locale, type Resolved } from "@/i18n/config";

interface RawStep {
  title: L;
  body: L;
  proof: L;
}

export type MethodStep = Resolved<RawStep>;

const steps: RawStep[] = [
  {
    title: { en: "Talking is the interface", es: "Hablar es la interfaz" },
    body: {
      en: "Your experts decide out loud. Meetings are transcribed and an agent turns them into tickets and a decision log, so nothing said is lost.",
      es: "Tus expertos deciden en voz alta. Las reuniones se transcriben y un agente las convierte en tickets y en un registro de decisiones, para que nada de lo dicho se pierda.",
    },
    proof: {
      en: "40% of YaQuedó's backlog came straight from conversations and follow-up.",
      es: "40% del backlog de YaQuedó salió directo de conversaciones y seguimiento.",
    },
  },
  {
    title: { en: "Every option has a price", es: "Cada opción tiene su precio" },
    body: {
      en: "Each technical choice comes with its alternatives and its monthly cost, so people who don't code can make the call.",
      es: "Cada decisión técnica llega con sus alternativas y su costo mensual, para que quien no programa pueda decidir.",
    },
    proof: {
      en: "19 architecture decisions on YaQuedó, each dated and priced.",
      es: "19 decisiones de arquitectura en YaQuedó, cada una con fecha y costo.",
    },
  },
  {
    title: { en: "Agents write, people decide", es: "Los agentes escriben, las personas deciden" },
    body: {
      en: "Claude drafts the tickets, docs, designs and code. A person reviews it, turns down the good-enough answer and owns the decision.",
      es: "Claude redacta los tickets, documentos, diseños y código. Una persona lo revisa, rechaza la respuesta que solo es suficiente y se hace responsable de la decisión.",
    },
    proof: {
      en: "142 tickets done in YaQuedó's first seven weeks.",
      es: "142 tickets cerrados en las primeras siete semanas de YaQuedó.",
    },
  },
  {
    title: { en: "Measure, change, measure again", es: "Medir, cambiar, volver a medir" },
    body: {
      en: "Every change is measured before and after, down to a screen-by-screen comparison when we refactor.",
      es: "Cada cambio se mide antes y después, hasta comparar pantalla por pantalla cuando refactorizamos.",
    },
    proof: {
      en: "132 of 132 screens identical after Bitácora's refactor.",
      es: "132 de 132 pantallas idénticas tras la refactorización de Bitácora.",
    },
  },
  {
    title: { en: "Check against something we didn't build", es: "Comparar contra algo que no construimos" },
    body: {
      en: "Numbers are tested against independent sources: figures the model never saw, another tool, the source document word for word.",
      es: "Los números se prueban contra fuentes independientes: cifras que el modelo nunca vio, otra herramienta, el documento original palabra por palabra.",
    },
    proof: {
      en: "569 of 569 facts in Bitácora found word for word in their source.",
      es: "569 de 569 datos de Bitácora encontrados palabra por palabra en su fuente.",
    },
  },
  {
    title: { en: "Gaps stay gaps", es: "Lo que falta, se dice" },
    body: {
      en: "Every handoff says what is still rough. We'd rather publish the caveat than a number that looks better than it is.",
      es: "Cada entrega dice qué sigue incompleto. Preferimos publicar la advertencia que un número que se ve mejor de lo que es.",
    },
    proof: {
      en: "The colonias map shows a range and its error on every estimate.",
      es: "El mapa de colonias muestra un rango y su error en cada estimación.",
    },
  },
];

export const getMethod = (lang: Locale): MethodStep[] => resolve(steps, lang);
