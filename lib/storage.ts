import { z } from "zod";
import { CATEGORIES, CategorySchema, FactSchema, type Category, type Fact } from "./schema";

const FAVORITES_KEY = "ff-favs";
const RECENT_KEY = "ff-recent";
const MAX_RECENT = 48;
const LAST_TOPIC_KEY = "ff-last-topic";
const SESSION_SIZE_KEY = "ff-session-size";
const THEME_KEY = "ff-theme";
const STREAK_KEY = "ff-streak";
const LAST_VISIT_KEY = "ff-last-visit";
const QUICK_NOTE_KEY = "ff-quick-note";
const SHOW_ALL_ELEMENTS_KEY = "ff-show-all";
const STUDY_SESSION_KEY = "ff-study-session";

const StudySessionSchema = z.object({
  fact: FactSchema,
  source: z.enum(["ai", "seed"]),
  count: z.number().int().nonnegative(),
  revealed: z.boolean(),
  status: z.enum(["reading", "paused", "complete"]),
});

export type StudySession = z.infer<typeof StudySessionSchema>;

export function getStudySession(): StudySession | null {
  try {
    const stored = localStorage.getItem(STUDY_SESSION_KEY);
    const parsed = StudySessionSchema.safeParse(stored ? JSON.parse(stored) : null);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function setStudySession(session: StudySession): void {
  try {
    localStorage.setItem(STUDY_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Learning can continue with browser storage disabled.
  }
}

export type ThemeOption = "light" | "cream" | "dark";


export function getFavorites(): Fact[] {
  try {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveFavorite(fact: Fact): void {
  try {
    if (typeof window === "undefined") return;
    const favorites = getFavorites();
    const exists = favorites.some(f => f.title === fact.title);
    if (!exists) {
      favorites.push(fact);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch {
    // Silently fail
  }
}

export function removeFavorite(title: string): void {
  try {
    if (typeof window === "undefined") return;
    const favorites = getFavorites();
    const filtered = favorites.filter(f => f.title !== title);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  } catch {
    // Silently fail
  }
}

const RecentCardSchema = z.array(z.object({ title: z.string(), subtopic: z.string().optional(), example: z.string().optional() }));

function readRecentCards(category: Category): z.infer<typeof RecentCardSchema> {
  try {
    const stored = localStorage.getItem(`${RECENT_KEY}-${category}`);
    const parsed = RecentCardSchema.safeParse(stored ? JSON.parse(stored) : []);
    return parsed.success ? parsed.data.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

export function addToRecent(fact: Fact): void {
  const category = CategorySchema.safeParse(fact.category);
  if (!category.success) return;
  try {
    const priorCards = readRecentCards(category.data).filter((card) => card.title !== fact.title);
    const recentCard = {
      title: fact.title,
      subtopic: category.data === "python" ? fact.pythonSkill : fact.subtopic,
      example: fact.example.length <= 600 ? fact.example : undefined,
    };
    localStorage.setItem(`${RECENT_KEY}-${category.data}`, JSON.stringify([recentCard, ...priorCards].slice(0, MAX_RECENT)));
  } catch {
    // Learning can continue with browser storage disabled.
  }
}

function getLegacyRecentTitles(): string[] {
  try {
    const parsed = z.array(z.string()).safeParse(JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]"));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function getRecentPractice(category: Category) {
  const cards = readRecentCards(category);
  return {
    avoid: Array.from(new Set([...cards.map((card) => card.title), ...getLegacyRecentTitles()])).slice(0, MAX_RECENT),
    recentSubtopics: Array.from(new Set(cards.flatMap((card) => card.subtopic ? [card.subtopic] : []))).slice(0, 3),
    recentExamples: cards.flatMap((card) => card.example ? [card.example] : []).slice(0, 4),
  };
}

export function clearStorage(): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.removeItem(FAVORITES_KEY);
    localStorage.removeItem(RECENT_KEY);
    for (const category of CATEGORIES) localStorage.removeItem(`${RECENT_KEY}-${category}`);
  } catch {
    // Silently fail
  }
}


// ── Last Topic ─────────────────────────────────────────────
export function getLastTopic(): string {
  try {
    if (typeof window === "undefined") return "python";
    return localStorage.getItem(LAST_TOPIC_KEY) || "python";
  } catch {
    return "python";
  }
}

export function setLastTopic(topic: string): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(LAST_TOPIC_KEY, topic);
  } catch {
    // Silently fail
  }
}

// ── Session Size ───────────────────────────────────────────
export function getSessionSize(): number {
  try {
    if (typeof window === "undefined") return 3;
    const size = Number(localStorage.getItem(SESSION_SIZE_KEY));
    return [1, 3, 5, 10].includes(size) ? size : 3;
  } catch {
    return 3;
  }
}

export function setSessionSize(size: number): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(SESSION_SIZE_KEY, String(size));
  } catch {
    // Silently fail
  }
}

// ── Theme ──────────────────────────────────────────────────
export function getTheme(): ThemeOption {
  try {
    if (typeof window === "undefined") return "light";
    const val = localStorage.getItem(THEME_KEY);
    if (val === "cream" || val === "dark") return val;
    return "light";
  } catch {
    return "light";
  }
}

export function setTheme(theme: ThemeOption): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Silently fail
  }
}

// ── Streak (positive framing) ──────────────────────────────
export function getStreak(): { days: number; isReturning: boolean } {
  try {
    if (typeof window === "undefined") return { days: 0, isReturning: false };
    const lastVisit = localStorage.getItem(LAST_VISIT_KEY);
    const streak = parseInt(localStorage.getItem(STREAK_KEY) || "0", 10);
    const today = new Date().toDateString();

    if (!lastVisit) {
      localStorage.setItem(LAST_VISIT_KEY, today);
      localStorage.setItem(STREAK_KEY, "1");
      return { days: 1, isReturning: false };
    }

    if (lastVisit === today) {
      return { days: streak, isReturning: false };
    }

    const lastDate = new Date(lastVisit);
    const todayDate = new Date(today);
    const diffMs = todayDate.getTime() - lastDate.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      const newStreak = streak + 1;
      localStorage.setItem(LAST_VISIT_KEY, today);
      localStorage.setItem(STREAK_KEY, String(newStreak));
      return { days: newStreak, isReturning: false };
    }

    // Absent > 1 day — reset streak, mark as returning
    localStorage.setItem(LAST_VISIT_KEY, today);
    localStorage.setItem(STREAK_KEY, "1");
    return { days: 1, isReturning: diffDays > 1 };
  } catch {
    return { days: 0, isReturning: false };
  }
}

// ── Quick Note ─────────────────────────────────────────────
export function getQuickNote(): string {
  try {
    if (typeof window === "undefined") return "";
    return localStorage.getItem(QUICK_NOTE_KEY) || "";
  } catch {
    return "";
  }
}

export function setQuickNote(note: string): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(QUICK_NOTE_KEY, note);
  } catch {
    // Silently fail
  }
}

// ── Show All Elements Toggle ───────────────────────────────
export function getShowAllElements(): boolean {
  try {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(SHOW_ALL_ELEMENTS_KEY) === "true";
  } catch {
    return false;
  }
}

export function setShowAllElements(show: boolean): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(SHOW_ALL_ELEMENTS_KEY, String(show));
  } catch {
    // Silently fail
  }
}
