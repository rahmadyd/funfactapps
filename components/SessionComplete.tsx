"use client";

import { useEffect, useRef } from "react";

interface SessionCompleteProps {
  factsSeen: number;
  itemLabel: "fakta" | "latihan";
  streakDays: number;
  onContinue: () => void;
}

export default function SessionComplete({
  factsSeen,
  itemLabel,
  streakDays,
  onContinue,
}: SessionCompleteProps) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div className="animate-card-in max-w-2xl mx-auto text-center py-12 px-6">
      {/* Big Check */}
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-3xl">
          ✓
        </div>
      </div>

      <h2 ref={heading} tabIndex={-1} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
        Sesi selesai 🎉
      </h2>

      <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mb-2 font-normal leading-relaxed">
        Kamu sudah melihat {factsSeen} {itemLabel} di sesi ini.
      </p>

      {streakDays > 1 && (
        <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-8">
          Sudah <strong className="text-zinc-600 dark:text-zinc-300">{streakDays} hari</strong> belajar 💪
        </p>
      )}

      {streakDays <= 1 && <div className="mb-8" />}

      <button
        onClick={onContinue}
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-semibold text-sm shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-100 active:scale-[0.98] transition-all min-w-[200px]"
      >
        Lanjut belajar →
      </button>
    </div>
  );
}
