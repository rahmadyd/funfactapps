import { z } from "zod";
import { hasJapanese } from "./japanese";
import { getPracticeContentIssue } from "./practice-content";

export const PYTHON_FRAMEWORKS = ["fastapi", "flask", "gradio", "streamlit", "chainlit", "nicegui", "django"] as const;

export const PYTHON_FRAMEWORK_LABELS: Record<(typeof PYTHON_FRAMEWORKS)[number], string> = {
  fastapi: "FastAPI",
  flask: "Flask",
  gradio: "Gradio",
  streamlit: "Streamlit",
  chainlit: "Chainlit",
  nicegui: "NiceGUI",
  django: "Django",
};

const archivedCodeCategories = ["htmlcss", "react", "tailwind", "nodejs"] as const;
const archivedCategories = [...archivedCodeCategories, "everydayenglish"] as const;

export const CATEGORIES = [
  "python",
  "programminglogic",
  ...PYTHON_FRAMEWORKS,
  "rust",
  "llm",
  "ieltsvocab",
  "toefl",
  "design",
  "clipstudiopaint",
  "pentablet",
  "japanese",
  "machinelearning",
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
  "publicspeaking",
  "confidence",
  "interview",
  "negosiasi",
  // Fase 1 — Software Engineering
  "javascript",
  "dsa",
  "networking",
  "restapi",
  "testing",
] as const;
export const CategorySchema = z.enum(CATEGORIES);
export type Category = z.infer<typeof CategorySchema>;

export const PythonSkillSchema = z.enum([
  "variables", "numbers", "conversion", "strings", "conditions", "lists", "loops", "functions", "dictionaries",
]);
export type PythonSkill = z.infer<typeof PythonSkillSchema>;
export function usesIllustratedDeck(category: Category): boolean {
  return category === "clipstudiopaint" || category === "pentablet";
}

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
const spokenLine = workedContent.pipe(nonEmptyText.max(150).refine((text) => !/[\r\n]/.test(text)));

export const FactSchema = z.object({
  category: z.enum([...CATEGORIES, ...archivedCategories]),
  pythonSkill: PythonSkillSchema.optional(),
  subtopic: nonEmptyText.max(240).optional(),
  title: nonEmptyText.max(250),
  body: nonEmptyText,
  example: workedContent,
  exampleFormat: z.enum(["code", "text"]).optional(),
  illustration: z.object({
    src: z.string().regex(/^\/practice\/[a-z0-9-]+\.webp$/),
    alt: nonEmptyText,
  }).optional(),
  codeWalkthrough: z.array(nonEmptyText).min(1).optional(),
  japaneseExamples: z.array(z.object({
    japanese: nonEmptyText.refine((text) => hasJapanese(text) && !/\r?\n/.test(text)),
    romaji: nonEmptyText.refine((text) => !hasJapanese(text) && !/\r?\n/.test(text) && /[a-z]/i.test(text)),
    label: nonEmptyText.max(36).optional(),
  })).min(1).max(2).optional(),
  result: workedContent,
  interviewHints: z.array(nonEmptyText.max(80)).min(1).max(2).optional(),
  negotiationFollowUp: z.object({
    kind: z.enum(["refusal", "counteroffer"]),
    theirReply: spokenLine,
    yourReply: spokenLine,
  }).optional(),
  why: nonEmptyText,
  howTo: z.array(nonEmptyText).min(1).max(8),
  usage: nonEmptyText,
  quote: z.string().optional(), // Optional quote for design, affirmation, publicspeaking & confidence
});

export type Fact = z.infer<typeof FactSchema>;

const codeCategories: readonly Fact["category"][] = [
  "python", "programminglogic", ...PYTHON_FRAMEWORKS, ...archivedCodeCategories, "rust", "machinelearning", "sql", "nosql",
  "excel", "linux", "git", "cicd", "docker", "javascript", "dsa", "networking", "restapi", "testing",
];

export function categoryUsesCode(category: Fact["category"]): boolean {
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
  .refine((fact) => (
    (fact.category !== "python" && fact.category !== "programminglogic") || fact.exampleFormat === "code"
  ), {
    path: ["exampleFormat"],
    message: "Contoh Python harus berupa kode.",
  })
  .refine((fact) => fact.category !== "python" || (fact.pythonSkill && fact.howTo.length === 1), {
    path: ["pythonSkill"],
    message: "Pilih satu konsep dasar Python dan beri satu langkah latihan.",
  })
  .refine((fact) => {
    if (!hasCodeExample(fact)) return true;
    const lineCount = getCodeLines(fact.example).length;
    if (fact.category === "python" && lineCount > 4) return false;
    if (fact.category === "programminglogic" && (lineCount < 2 || lineCount > 6)) return false;
    return fact.codeWalkthrough?.length === lineCount;
  }, {
    path: ["codeWalkthrough"],
    message: "Beri satu penjelasan untuk tiap baris kode yang tidak kosong.",
  })
  .refine((fact) => {
    if (fact.category !== "negosiasi") return true;
    const lines = fact.result.trim().split(/\r?\n/);
    return fact.exampleFormat === "text" && fact.howTo.length === 1 && lines.length <= 2
      && lines.every((line) => line.trim().length > 0 && line.trim().length <= 150);
  }, {
    path: ["result"],
    message: "Beri satu atau dua kalimat singkat dan satu langkah latihan.",
  })
  .refine((fact) => fact.category !== "negosiasi" || (
    fact.example.trim().length <= 240 && fact.example.trim().split(/\r?\n/).length <= 2
    && !/^\s*(?:aku|kamu|dia|atasan|klien|teman|rekan(?: kerja)?|keluarga)\s*:/im.test(fact.example)
    && !/^\s*(?:aku|saya)\s+/im.test(fact.example)
  ), {
    path: ["example"],
    message: "Tulis satu situasi singkat dalam paling banyak dua baris dan simpan percakapan di bagian dialog.",
  })
  .refine((fact) => fact.category !== "negosiasi" || Boolean(fact.negotiationFollowUp), {
    path: ["negotiationFollowUp"],
    message: "Beri satu contoh penolakan atau tawaran balik, lalu satu jawaban yang cocok.",
  })
  .refine((fact) => {
    if (fact.category !== "interview") return true;
    const lines = fact.result.trim().split(/\r?\n/);
    return fact.exampleFormat === "text" && fact.example.trim().length <= 220
      && fact.interviewHints?.length && fact.howTo.length === 1 && lines.length <= 3
      && lines.every((line) => line.trim().length > 0 && line.trim().length <= 140)
      && !/\b(?:AI engineer|machine learning engineer|coding test|soal coding)\b/i.test(`${fact.title} ${fact.example} ${fact.result}`);
  }, {
    path: ["interviewHints"],
    message: "Buat satu pertanyaan interview kerja umum dengan kisi-kisi singkat dan contoh jawaban pendek.",
  })
  .superRefine((fact, context) => {
    const issue = getPracticeContentIssue(fact);
    if (issue) context.addIssue({ code: z.ZodIssueCode.custom, ...issue });
  });

export const FACT_REQUEST_TIMEOUT_MS = 6000;

export const RequestSchema = z.object({
  category: z.enum([...CATEGORIES, "mixed"]),
  avoid: z.array(z.string().max(120)).max(15).default([]),
});

export type FactRequest = z.infer<typeof RequestSchema>;
