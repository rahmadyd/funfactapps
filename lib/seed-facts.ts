import seed from "@/data/seed-facts.json";
import { PracticeFactSchema, type Category, type Fact } from "@/lib/schema";

const seedFacts = seed.flatMap((entry) => {
  const parsed = PracticeFactSchema.safeParse(entry);
  return parsed.success ? [parsed.data] : [];
});

export function pickSeedFact(category: Category, avoid: string[]): Fact | undefined {
  const matching = seedFacts.filter((fact) => fact.category === category);
  const unseen = matching.filter((fact) => !avoid.includes(fact.title));
  const pool = unseen.length > 0 ? unseen : matching;
  return pool[Math.floor(Math.random() * pool.length)];
}
