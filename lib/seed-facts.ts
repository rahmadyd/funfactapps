import seed from "@/data/seed-facts.json";
import { PracticeFactSchema, type Category, type Fact } from "@/lib/schema";

const seedFacts = seed.flatMap((entry) => {
  const parsed = PracticeFactSchema.safeParse(entry);
  return parsed.success ? [parsed.data] : [];
});

const curatedCards: Partial<Record<Category, Fact[]>> = {
  python: seedFacts.filter((fact) => fact.category === "python"),
  programminglogic: seedFacts.filter((fact) => fact.category === "programminglogic"),
  ieltsvocab: seedFacts.filter((fact) => fact.category === "ieltsvocab"),
  clipstudiopaint: seedFacts.filter((fact) => fact.category === "clipstudiopaint"),
  pentablet: seedFacts.filter((fact) => fact.category === "pentablet"),
};

export function getCuratedCards(category: Category): Fact[] | undefined {
  return curatedCards[category];
}

export function getNegotiationFollowUp(fact: Fact): Fact["negotiationFollowUp"] {
  if (fact.category !== "negosiasi") return;
  return fact.negotiationFollowUp ?? seedFacts.find((card) => card.category === "negosiasi"
    && card.title === fact.title && card.example === fact.example && card.result === fact.result)?.negotiationFollowUp;
}

export function pickSeedFact(category: Category, recent: string[]): Fact | undefined {
  const matching = getCuratedCards(category) ?? seedFacts.filter((fact) => fact.category === category);
  let pool = matching.filter((fact) => !recent.includes(fact.title));
  if (pool.length === 0 && matching.length > 1) {
    const lastTitle = recent.find((title) => matching.some((fact) => fact.title === title));
    pool = matching.filter((fact) => fact.title !== lastTitle);
  }
  if (pool.length === 0) return matching[0];
  return pool[Math.floor(Math.random() * pool.length)];
}
