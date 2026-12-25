import { z } from "zod";

export const CATEGORIES = [
  "python",
  "rust",
  "llm",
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
  codeWalkthrough: z.array(nonEmptyText).min(1).max(4).optional(),
  result: workedContent,
  why: nonEmptyText,
  howTo: z.array(nonEmptyText).min(1).max(8),
  usage: nonEmptyText,
  quote: z.string().optional(), // Optional quote for design, affirmation, publicspeaking & confidence
});

export const PythonFactSchema = FactSchema.extend({
  category: z.literal("python"),
  exampleFormat: z.literal("code"),
  codeWalkthrough: z.array(nonEmptyText).min(1).max(4),
}).refine((fact) => {
  const codeLines = fact.example.split("\n").filter((line) => line.trim());
  return fact.codeWalkthrough.length === codeLines.length;
}, {
  path: ["codeWalkthrough"],
  message: "Beri satu penjelasan untuk tiap baris kode yang tidak kosong.",
});

export type Fact = z.infer<typeof FactSchema>;
export type Category = Fact["category"];

export const FACT_REQUEST_TIMEOUT_MS = 6000;

export const RequestSchema = z.object({
  category: z.enum([...CATEGORIES, "mixed"]),
  avoid: z.array(z.string().max(120)).max(15).default([]),
});

export type FactRequest = z.infer<typeof RequestSchema>;
