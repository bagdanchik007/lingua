"use client";

import { useMemo } from "react";

const TIPS = [
  "Wiederhole fällige Vokabeln, bevor du neue lernst.",
  "Lies die Grammatik-Erklärung laut – das hilft beim Behalten.",
  "Kurze Sessions (10–15 Min.) jeden Tag schlagen lange Pauken.",
  "Im KI-Chat den Modus „correction“ nutzen, um Fehler zu sehen.",
  "Nur DE & EN zuerst – Tiefe statt Breite.",
  "Bewerte Karten ehrlich (0–5), sonst wird der SRS-Plan ungenau.",
];

export default function DailyTip() {
  const tip = useMemo(() => {
    const day = new Date().getDate();
    return TIPS[day % TIPS.length];
  }, []);

  return (
    <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm dark:border-sky-900 dark:bg-sky-950/40">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
        Tipp des Tages
      </p>
      <p className="mt-1 text-sky-900 dark:text-sky-100">{tip}</p>
    </div>
  );
}
