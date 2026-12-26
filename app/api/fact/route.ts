import { NextResponse } from "next/server";
import { z } from "zod";
import { allowsNegotiationMoney, buildMessages, pickCategory, pickPythonSkill, pickSubtopic } from "@/lib/prompts";
import { mentionsNegotiationMoney } from "@/lib/practice-content";
import { PracticeFactSchema, CATEGORIES, FACT_REQUEST_TIMEOUT_MS, PythonSkillSchema, usesIllustratedDeck } from "@/lib/schema";
import { normalizeCardText, pickSeedFact } from "@/lib/seed-facts";
import seed from "@/data/seed-facts.json";

export const maxDuration = 30;

// Daftar model fallback — diprioritaskan model yang aktif dan tersedia di akun Groq
const FALLBACK_MODELS = [
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
];

function cleanApiKey(raw?: string): string {
  if (!raw) return "";
  let key = raw.trim();
  if (key.includes("gsk_")) {
    const match = key.match(/gsk_[A-Za-z0-9_-]+/);
    if (match) key = match[0];
  }
  return key.trim();
}

function cleanModel(raw?: string): string {
  if (!raw) return FALLBACK_MODELS[0];
  let m = raw.trim();
  if (m.includes("GROQ_MODEL")) {
    const line = m.split("\n").find((l) => l.includes("GROQ_MODEL")) || "";
    m = line.replace(/GROQ_MODEL[:=\s]+/i, "").trim();
  }
  return m || FALLBACK_MODELS[0];
}

const ReqSchema = z.object({
  category: z.enum([...CATEGORIES, "mixed"]).default("mixed"),
  avoid: z.array(z.string()).default([]),
  recentSubtopics: z.array(z.string().max(240)).max(3).default([]),
  recentExamples: z.array(z.string().max(600)).max(4).default([]),
});

/**
 * GET /api/fact — Health check endpoint.
 * Cek apakah Groq API key terkonfigurasi dan model tersedia.
 */
export async function GET() {
  const apiKey = cleanApiKey(process.env.GROQ_API_KEY);
  const isKeyValid =
    apiKey &&
    !apiKey.includes("isi_dengan_kunci") &&
    apiKey.trim().length > 10;

  let groqStatus = "not_configured";
  let availableModels: string[] = [];

  // Coba ping Groq untuk verifikasi API key benar-benar valid
  if (isKeyValid) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/models", {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json();
        availableModels = (data.data || []).map((m: any) => m.id);
        groqStatus = "connected";
      } else {
        groqStatus = `error_${res.status}`;
      }
    } catch (err) {
      groqStatus = `unreachable: ${err instanceof Error ? err.message : String(err)}`;
    }
  }

  return NextResponse.json({
    status: "ok",
    groqConfigured: !!isKeyValid,
    groqStatus,
    configuredModel: cleanModel(process.env.GROQ_MODEL),
    availableModels: availableModels.length > 0 ? availableModels : "run GET /api/fact to check",
    seedCategories: Array.from(new Set((seed as any[]).map((f) => f.category))),
    seedTotal: (seed as any[]).length,
    allCategories: CATEGORIES,
  });
}

/**
 * POST /api/fact — Generate fakta baru.
 * Prioritas: AI (Groq) → retry dengan model fallback → seed data.
 */
export async function POST(req: Request) {
  const deadline = performance.now() + FACT_REQUEST_TIMEOUT_MS;
  let bodyJson: unknown = {};
  try {
    bodyJson = await req.json();
    if (bodyJson && typeof bodyJson === "object" && "category" in bodyJson) {
      const rawCat = (bodyJson as Record<string, unknown>).category;
      if (rawCat === "git/github" || rawCat === "git-github" || rawCat === "github")
        (bodyJson as Record<string, unknown>).category = "git";
      if (rawCat === "ci/cd" || rawCat === "ci-cd" || rawCat === "ci_cd")
        (bodyJson as Record<string, unknown>).category = "cicd";
      if (
        rawCat === "publicspeaking" ||
        rawCat === "public-speaking" ||
        rawCat === "public_speaking" ||
        rawCat === "speaking" ||
        rawCat === "diplomasi"
      )
        (bodyJson as Record<string, unknown>).category = "publicspeaking";
      if (
        rawCat === "confidence" ||
        rawCat === "percayadiri" ||
        rawCat === "percaya-diri" ||
        rawCat === "percaya_diri" ||
        rawCat === "self-confidence"
      )
        (bodyJson as Record<string, unknown>).category = "confidence";
      if (rawCat === "js" || rawCat === "typescript" || rawCat === "ts" || rawCat === "js/ts")
        (bodyJson as Record<string, unknown>).category = "javascript";
      if (rawCat === "algorithms" || rawCat === "data-structures" || rawCat === "algo")
        (bodyJson as Record<string, unknown>).category = "dsa";
      if (rawCat === "http" || rawCat === "network" || rawCat === "networking-http")
        (bodyJson as Record<string, unknown>).category = "networking";
      if (rawCat === "rest" || rawCat === "api" || rawCat === "rest-api" || rawCat === "auth")
        (bodyJson as Record<string, unknown>).category = "restapi";
      if (rawCat === "test" || rawCat === "unit-test" || rawCat === "tdd")
        (bodyJson as Record<string, unknown>).category = "testing";
    }
  } catch {
    return NextResponse.json({ error: "Permintaan fakta tidak valid." }, { status: 400 });
  }

  const parsed = ReqSchema.safeParse(bodyJson);
  if (!parsed.success) {
    return NextResponse.json({ error: "Permintaan fakta tidak valid." }, { status: 400 });
  }
  const { category, avoid, recentSubtopics, recentExamples } = parsed.data;
  const cat = pickCategory(category);

  const apiKey = cleanApiKey(process.env.GROQ_API_KEY);
  const isKeyValid =
    apiKey &&
    !apiKey.includes("isi_dengan_kunci") &&
    apiKey.trim().length > 10;

  // ── AI Generation (Groq) dengan retry + fallback model ──────────────
  const timeLeft = Math.floor(deadline - performance.now());
  if (!usesIllustratedDeck(cat) && isKeyValid && timeLeft > 0 && !req.signal.aborted) {
    const primaryModel = cleanModel(process.env.GROQ_MODEL);
    // Buat daftar model: primary dulu, lalu fallback yang belum ada
    const modelsToTry = [
      primaryModel,
      ...FALLBACK_MODELS.filter((m) => m !== primaryModel),
    ];

    const signal = AbortSignal.any([req.signal, AbortSignal.timeout(timeLeft)]);
    const errors: string[] = [];
    const usedSubtopics = [...recentSubtopics];
    const usedPythonSkills = PythonSkillSchema.options.filter((skill) => recentSubtopics.includes(skill));
    const recentTitles = new Set(avoid.map(normalizeCardText));
    const examples = new Set(recentExamples.map(normalizeCardText));

    for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
      if (signal.aborted || performance.now() >= deadline) break;
      const model = modelsToTry[attempt];

      try {
        const pythonSkill = cat === "python" ? pickPythonSkill(usedPythonSkills) : undefined;
        if (pythonSkill) usedPythonSkills.push(pythonSkill);
        const subtopic = pythonSkill ?? pickSubtopic(cat, usedSubtopics);
        usedSubtopics.unshift(subtopic);
        const messages = buildMessages(cat, {
          avoid: avoid.slice(0, 15),
          recentExamples: recentExamples.slice(0, 2).map((example) => example.slice(0, 280)),
          subtopic,
          pythonSkill,
        });

        const res = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model,
              messages,
              temperature: 0.95,
              top_p: 0.9,
              max_tokens: 2048,
              response_format: { type: "json_object" },
            }),
            signal,
          }
        );

        if (!res.ok) {
          const errBody = await res.text().catch(() => "unknown");
          const errMsg = `[attempt ${attempt + 1}] Groq ${res.status} (model: ${model}): ${errBody.substring(0, 300)}`;
          console.error(`[funfact] ${errMsg}`);
          errors.push(errMsg);
          continue; // Coba lagi dengan model berikutnya
        }

        const data = await res.json();
        const raw = data.choices?.[0]?.message?.content ?? "";

        if (!raw || raw.trim().length === 0) {
          const errMsg = `[attempt ${attempt + 1}] Empty AI response (model: ${model})`;
          console.error(`[funfact] ${errMsg}`);
          errors.push(errMsg);
          continue;
        }

        let jsonData: unknown;
        try {
          jsonData = JSON.parse(raw);
        } catch {
          const errMsg = `[attempt ${attempt + 1}] JSON parse failed (model: ${model}): ${raw.substring(0, 200)}`;
          console.error(`[funfact] ${errMsg}`);
          errors.push(errMsg);
          continue;
        }

        const validated = PracticeFactSchema.safeParse(jsonData);
        if (!validated.success) {
          const schemaErrors = validated.error.flatten();
          const errMsg = `[attempt ${attempt + 1}] Schema validation failed (model: ${model}): ${JSON.stringify(schemaErrors.fieldErrors)}`;
          console.error(`[funfact] ${errMsg}`);
          errors.push(errMsg);
          continue;
        }

        if (validated.data.category !== cat) {
          errors.push(`[attempt ${attempt + 1}] Unexpected category: ${validated.data.category}`);
          continue;
        }
        if (cat === "negosiasi" && !allowsNegotiationMoney(subtopic) && mentionsNegotiationMoney(validated.data)) {
          errors.push(`[attempt ${attempt + 1}] Money example does not fit this negotiation subtopic.`);
          continue;
        }
        if (pythonSkill && validated.data.pythonSkill !== pythonSkill) {
          errors.push(`[attempt ${attempt + 1}] Unexpected Python skill.`);
          continue;
        }
        if (recentTitles.has(normalizeCardText(validated.data.title)) || examples.has(normalizeCardText(validated.data.example))) {
          errors.push(`[attempt ${attempt + 1}] Repeated title or example.`);
          continue;
        }

        if (signal.aborted || performance.now() >= deadline) break;
        return NextResponse.json({
          fact: { ...validated.data, subtopic },
          source: "ai" as const,
          _model: model,
        });
      } catch (err) {
        if (signal.aborted) break;
        const errMsg = `[attempt ${attempt + 1}] Exception (model: ${model}): ${err instanceof Error ? err.message : String(err)}`;
        console.error(`[funfact] ${errMsg}`);
        errors.push(errMsg);
        continue;
      }
    }

    if (!req.signal.aborted) {
      if (signal.aborted || performance.now() >= deadline) {
        errors.push(`Groq time budget exceeded (${FACT_REQUEST_TIMEOUT_MS} ms)`);
      }
      console.error(`[funfact] AI generation failed for category "${cat}":\n${errors.join("\n")}`);
    }
  }

  const fact = pickSeedFact(cat, avoid, recentSubtopics, recentExamples);
  if (!fact) {
    return NextResponse.json({ error: "Fakta untuk topik ini belum tersedia." }, { status: 503 });
  }
  return NextResponse.json({ fact, source: "seed" as const });
}
