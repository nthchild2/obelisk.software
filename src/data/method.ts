/**
 * How Obelisk works, as shown on the home page and the services page.
 * Each step is backed by something we did: the proof line says what and where.
 */

export interface MethodStep {
  title: string;
  body: string;
  proof: string;
}

export const method: MethodStep[] = [
  {
    title: "Talking is the interface",
    body: "Your experts decide out loud. Meetings are transcribed and an agent turns them into tickets and a decision log, so nothing said is lost.",
    proof: "40% of YaQuedó's backlog came straight from conversations and follow-up.",
  },
  {
    title: "Every option has a price",
    body: "Each technical choice comes with its alternatives and its monthly cost, so people who don't code can make the call.",
    proof: "19 architecture decisions on YaQuedó, each dated and priced.",
  },
  {
    title: "Agents write, people decide",
    body: "Claude drafts the tickets, docs, designs and code. A person reviews it, turns down the good-enough answer and owns the decision.",
    proof: "142 tickets done in YaQuedó's first seven weeks.",
  },
  {
    title: "Measure, change, measure again",
    body: "Every change is measured before and after, down to a screen-by-screen comparison when we refactor.",
    proof: "132 of 132 screens identical after Bitácora's refactor.",
  },
  {
    title: "Check against something we didn't build",
    body: "Numbers are tested against independent sources: figures the model never saw, another tool, the source document word for word.",
    proof: "569 of 569 facts in Bitácora found word for word in their source.",
  },
  {
    title: "Gaps stay gaps",
    body: "Every handoff says what is still rough. We'd rather publish the caveat than a number that looks better than it is.",
    proof: "The colonias map shows a range and its error on every estimate.",
  },
];
