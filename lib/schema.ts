import { z } from "zod";
import { hasJapanese } from "./japanese";

export const CATEGORIES = [
  "python",
  "rust",
  "llm",
  "everydayenglish",
  "toefl",
  "design",
  "japanese",
  "machinelearning",
  "react",
  "nodejs",
  "sql",
  "nosql",
  "excel",
  "ielts",
  "ieltssentences",
  "affirmation",
  "linux",
  "git",
  "cicd",
  "docker",
  "tailwind",
  "publicspeaking",
  "confidence",
  "interview",
  // Fase 1 — Software Engineering
  "javascript",
  "htmlcss",
  "dsa",
  "networking",
  "restapi",
  "testing",
] as const;

const nonEmptyText = z.string().trim().min(1);
const workedContent = z.string().refine((value) => {
  const content = value
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, "")
    .trim()
    .replace(/^```[^\r\n]*\r?\n([\s\S]*?)```$/, "$1")
    .trim();
  return content.length > 0
    && !/^[-–—.…?*`_\s]+$/.test(content)
    && !/^(?:n\s*\/\s*a|tbd|placeholder|belum tersedia|tidak ada (?:contoh|hasil))\.?$/i.test(content);
}, "Isi contoh atau hasil harus konkret.");

export const FactSchema = z.object({
  category: z.enum(CATEGORIES),
  title: nonEmptyText.max(250),
  body: nonEmptyText,
  example: workedContent,
  exampleFormat: z.enum(["code", "text"]).optional(),
  codeWalkthrough: z.array(nonEmptyText).min(1).optional(),
  japaneseExamples: z.array(z.object({
    japanese: nonEmptyText.refine((text) => hasJapanese(text) && !/\r?\n/.test(text)),
    romaji: nonEmptyText.refine((text) => !hasJapanese(text) && !/\r?\n/.test(text) && /[a-z]/i.test(text)),
    label: nonEmptyText.max(36).optional(),
  })).min(1).max(2).optional(),
  result: workedContent,
  why: nonEmptyText,
  howTo: z.array(nonEmptyText).min(1).max(8),
  usage: nonEmptyText,
  quote: z.string().optional(), // Optional quote for design, affirmation, publicspeaking & confidence
});

export type Fact = z.infer<typeof FactSchema>;
export type Category = Fact["category"];

const codeCategories: readonly Category[] = [
  "python", "rust", "machinelearning", "react", "nodejs", "sql", "nosql",
  "excel", "linux", "git", "cicd", "docker", "tailwind",
  "javascript", "htmlcss", "dsa", "networking", "restapi", "testing",
];

export function categoryUsesCode(category: Category): boolean {
  return codeCategories.includes(category);
}

export function hasCodeExample(fact: Pick<Fact, "category" | "exampleFormat">): boolean {
  return categoryUsesCode(fact.category) && fact.exampleFormat !== "text";
}

export function getCodeLines(example: string) {
  return example.split(/\r?\n/)
    .map((code, index) => ({ code, number: index + 1 }))
    .filter(({ code }) => code.trim());
}

export const PracticeFactSchema = FactSchema
  .refine((fact) => fact.category !== "japanese" || (
    fact.exampleFormat === "text" && fact.japaneseExamples?.length
    && (fact.japaneseExamples.length === 1 || fact.japaneseExamples.every((example) => example.label))
  ), {
    path: ["japaneseExamples"],
    message: "Pasangkan setiap contoh Jepang dengan romajinya dan beri label jika ada dua bentuk.",
  })
  .refine((fact) => fact.category !== "python" || fact.exampleFormat === "code", {
    path: ["exampleFormat"],
    message: "Contoh Python harus berupa kode.",
  })
  .refine((fact) => {
    if (!hasCodeExample(fact)) return true;
    const lineCount = getCodeLines(fact.example).length;
    return fact.codeWalkthrough?.length === lineCount && (fact.category !== "python" || lineCount <= 4);
  }, {
    path: ["codeWalkthrough"],
    message: "Beri satu penjelasan untuk tiap baris kode yang tidak kosong.",
  });

export const FACT_REQUEST_TIMEOUT_MS = 6000;

export const RequestSchema = z.object({
  category: z.enum([...CATEGORIES, "mixed"]),
  avoid: z.array(z.string().max(120)).max(15).default([]),
});

export type FactRequest = z.infer<typeof RequestSchema>;
