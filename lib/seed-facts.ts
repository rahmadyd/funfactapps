import seed from "@/data/seed-facts.json";
import { PracticeFactSchema, type Category, type Fact } from "@/lib/schema";

const seedFacts = seed.flatMap((entry) => {
  const parsed = PracticeFactSchema.safeParse(entry);
  return parsed.success ? [parsed.data] : [];
});

export function getNegotiationFollowUp(fact: Fact): Fact["negotiationFollowUp"] {
  if (fact.category !== "negosiasi") return;
  return fact.negotiationFollowUp ?? seedFacts.find((card) => card.category === "negosiasi"
    && card.title === fact.title && card.example === fact.example && card.result === fact.result)?.negotiationFollowUp;
}

export function normalizeCardText(text: string): string {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

export function pickSeedFact(
  category: Category,
  recent: string[],
  recentSubtopics: string[] = [],
  recentExamples: string[] = [],
): Fact | undefined {
  const matching = seedFacts.filter((fact) => fact.category === category);
  const recentTitles = new Set(recent.map(normalizeCardText));
  let pool = matching.filter((fact) => !recentTitles.has(normalizeCardText(fact.title)));
  if (pool.length === 0 && matching.length > 1) {
    const titles = matching.map((fact) => normalizeCardText(fact.title));
    const coolDown = Array.from(recentTitles).filter((title) => titles.includes(title))
      .slice(0, Math.floor(matching.length / 2));
    pool = matching.filter((fact) => !coolDown.includes(normalizeCardText(fact.title)));
  }
  if (pool.length === 0) return matching[0];
  const examples = new Set(recentExamples.map(normalizeCardText));
  const freshExamples = pool.filter((fact) => !examples.has(normalizeCardText(fact.example)));
  if (freshExamples.length > 0) pool = freshExamples;
  const varied = pool.filter((fact) => !recentSubtopics.includes(fact.pythonSkill ?? fact.subtopic ?? ""));
  if (varied.length > 0) pool = varied;
  return pool[Math.floor(Math.random() * pool.length)];
}
