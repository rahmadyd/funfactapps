import type { Fact } from "./schema";

const rupiahAmount = /(?<![a-z\d.,])(?:(rp\.?)[ \t]*)?(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)(?:[ \t]*(juta|jt|ribu|rb|k|rupiah)\b)?(?![a-z\d])/gi;
const budgetCue = /\b(?:anggaran(?:ku|mu|nya)?|budget(?:ku|mu|nya)?|bujet(?:ku|mu|nya)?|dana(?:ku|mu|nya)?|batas\s+(?:biaya|harga|belanja|pengeluaran|atas)|batas(?:nya)?\s+maksimal|harga\s+maksimal|(?:cuma|hanya)\s+(?:punya|bisa\s+bayar))\b[ \t]*(?:(?:maksimal|maksimum|kamu|kita|saya|aku|adalah|sebesar|sekitar|cuma|hanya|mentok|sampai|untuk|di|beli|uang|dana)\b[ \t]*)*[:=]?[ \t]*$/i;
const acceptsOffer = /^(?:(?:oke?|okay|baik|boleh)[\s,.!]+)?(?:(?:aku|saya)\s+)?(?:setuju|sepakat|deal|(?:mau\s+|jadi\s+)?ambil|(?:langsung\s+)?(?:bayar|transfer))\b/i;

function rupiahAmounts(text: string) {
  return Array.from(text.matchAll(rupiahAmount), ({ 0: raw, 1: prefix, 2: digits, 3: unit, index = 0 }) => {
    const grouped = /^\d{1,3}(?:[.,]\d{3})+$/.test(digits);
    const amount = Number(grouped ? digits.replace(/[.,]/g, "") : digits.replace(",", "."));
    const suffix = unit?.toLowerCase();
    const multiplier = suffix === "juta" || suffix === "jt" ? 1_000_000
      : suffix === "ribu" || suffix === "rb" || suffix === "k" ? 1_000 : 1;
    return { index, end: index + raw.length, value: amount * multiplier, explicit: Boolean(prefix || unit || grouped || amount >= 1_000) };
  });
}

function budgetViolation(fact: Fact): string | undefined {
  const limits = [fact.example, fact.body, fact.title].flatMap((setup) => rupiahAmounts(setup).filter(({ index }) => (
    budgetCue.test(setup.slice(Math.max(0, index - 100), index))
  )));
  if (limits.length === 0) return;

  const ceiling = Math.min(...limits.map(({ value }) => value));
  const isOver = (line: string) => {
    let total = 0;
    let priorEnd = 0;
    return rupiahAmounts(line).some(({ index, end, value, explicit }) => {
      const shortOffer = !explicit && ceiling >= 100_000 && /^\d{3}$/.test(line.slice(index, end))
        && /\b(?:tawar|harga|ambil|bayar|kalau|bisa|jadi|di)\s+$/i.test(line.slice(0, index))
        && !/^\s+(?:unit|barang|orang|kali|menit|detik|gram|ml)\b/i.test(line.slice(end));
      if (!explicit && !shortOffer) return false;
      const addsCost = /^(?:\s|,)*(?:\+|plus\b|ditambah\b|tambah\b|belum termasuk\b|di luar\b|dan\s+(?:biaya|ongkir)\b)/i
        .test(line.slice(priorEnd, index));
      const rupiah = shortOffer ? value * 1_000 : value;
      total = addsCost ? total + rupiah : rupiah;
      priorEnd = end;
      return total > ceiling;
    });
  };
  if (isOver(fact.result)) return "result";
  const followUp = fact.negotiationFollowUp;
  if (followUp && (isOver(followUp.yourReply) || (
    isOver(followUp.theirReply)
    && acceptsOffer.test(followUp.yourReply) && !rupiahAmounts(followUp.yourReply).some(({ explicit }) => explicit)
  ))) return "negotiationFollowUp";
}

export function mentionsNegotiationMoney(fact: Fact): boolean {
  const text = [fact.title, fact.body, fact.example, fact.result,
    fact.negotiationFollowUp?.theirReply, fact.negotiationFollowUp?.yourReply].join(" ");
  return /\b(?:anggaran(?:ku|mu|nya)?|budget(?:ku|mu|nya)?|gaji|harga|biaya|bayar|pembayaran|ongkir|cicilan|patungan|rupiah)\b|\brp\.?\s*\d/i.test(text);
}

const continuingPeriod = /\b(?:(?:over|in|during|throughout|for)\s+the\s+(?:past|last)\s+(?:\w+\s+){0,2}(?:days?|weeks?|months?|quarters?|years?|decades?)|since\s+(?:\d{4}|last\s+\w+))\b/i;
const presentTrend = /\b(?:(?:remains?|stays?|is|are)\s+(?:largely\s+|relatively\s+)?(?:stable|steady|constant|flat|unchanged)|(?:rises|falls|increases|decreases|declines))\b/i;
const perfectTrend = /\b(?:has|have)\s+(?:risen|fallen|increased|decreased|declined|remained|stayed)\b/i;
const finishedPeriod = /\b(?:last\s+(?:week|month|quarter|year)|yesterday|in\s+(?:19|20)\d{2})\b/i;

function hasInconsistentIeltsTense(example: string) {
  const sentences = example.replace(/[*_]/g, "").split(/[;!?\n]|\.(?!\d)/);
  return sentences.some((sentence) => sentence.split(/,(?!\d)/).some((part, index, parts) => {
    const leadingPeriod = index === 0 && /^\s*(?:over|in|during|throughout|for|since|last\s|yesterday)\b/i.test(part)
      && (continuingPeriod.test(part) || finishedPeriod.test(part));
    const clause = leadingPeriod && parts[1] ? `${part} ${parts[1]}` : part;
    const continues = continuingPeriod.test(clause);
    return (continues && presentTrend.test(clause))
      || (!continues && !/\bsince\b/i.test(clause) && perfectTrend.test(clause) && finishedPeriod.test(clause));
  }));
}

export function getPracticeContentIssue(fact: Fact): { path: string[]; message: string } | undefined {
  if (fact.category === "negosiasi") {
    const field = budgetViolation(fact);
    if (field) return { path: [field], message: "Kalimat pembuka dan jawaban harus tetap dalam batas anggaran pengguna." };
  }
  if ((fact.category === "ieltsvocab" || fact.category === "ieltssentences") && hasInconsistentIeltsTense(fact.example)) {
    return { path: ["example"], message: "Gunakan bentuk waktu yang sesuai dengan periode pada contoh IELTS." };
  }
}
