const japaneseScript = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f々〇]/;
const japanesePhrases = /((?:(?:\[[\u3400-\u9fff々〇]+\]\{[\u3040-\u30ff]+\}|[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f々〇](?:\{[\u3040-\u30ff]+\})?)[ \t]*)+[、。！？!?]?)/g;

export function hasJapanese(text: string): boolean {
  return japaneseScript.test(text);
}

export type JapaneseExample = { japanese: string; romaji?: string; label?: string };

export function readLegacyJapaneseExamples(example: string): JapaneseExample[] {
  const pairs: JapaneseExample[] = [];
  for (const line of example.split(/\r?\n/)) {
    for (const part of line.split(japanesePhrases)) {
      const text = part.trim();
      if (hasJapanese(text)) {
        pairs.push({ japanese: text });
        continue;
      }
      const current = pairs[pairs.length - 1];
      if (!current || current.romaji) continue;
      const reading = (text.match(/^\(([^)]+)\)/)?.[1] ?? text.split("=")[0])
        .replace(/^romaji\s*:\s*/i, "")
        .trim();
      if (/[a-z]/i.test(reading)) current.romaji = reading;
    }
  }
  return pairs;
}
