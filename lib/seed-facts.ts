import seed from "@/data/seed-facts.json";
import { PracticeFactSchema, type Category, type Fact } from "@/lib/schema";

const seedFacts = seed.flatMap((entry) => {
  const parsed = PracticeFactSchema.safeParse(entry);
  return parsed.success ? [parsed.data] : [];
});

const courses: Partial<Record<Category, Fact[]>> = {
  python: seedFacts.filter((fact) => fact.category === "python"),
  programminglogic: seedFacts.filter((fact) => fact.category === "programminglogic"),
  ieltsvocab: seedFacts.filter((fact) => fact.category === "ieltsvocab"),
  clipstudiopaint: seedFacts.filter((fact) => fact.category === "clipstudiopaint"),
  pentablet: seedFacts.filter((fact) => fact.category === "pentablet"),
};

export function getCourseLessons(category: Category): Fact[] | undefined {
  return courses[category];
}

export function pickSeedFact(category: Category, avoid: string[]): Fact | undefined {
  const course = getCourseLessons(category);
  const matching = course ?? seedFacts.filter((fact) => fact.category === category);
  const unseen = matching.filter((fact) => !avoid.includes(fact.title));
  if (course) return unseen[0] ?? matching[0];
  const pool = unseen.length > 0 ? unseen : matching;
  return pool[Math.floor(Math.random() * pool.length)];
}
