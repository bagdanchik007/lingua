"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { getLanguages, getVocabulary } from "@/lib/api";

type Vocab = { id: number; word: string; translation: string };

export default function VocabularyPage() {
  const [items, setItems] = useState<Vocab[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const langs = await getLanguages();
        const de = langs.find((l) => l.code === "de") || langs[0];
        if (!de) {
          setError("Keine Sprache gefunden – bitte Backend seeden.");
          return;
        }
        const data = await getVocabulary(de.id);
        setItems(data.items || (data as unknown as Vocab[]) || []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Fehler");
      }
    })();
  }, []);

  return (
    <AuthGuard>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Vokabeln</h1>
        <p className="text-sm text-slate-600">Erste Liste (DE) – SRS-Review folgt in F3</p>
        {error && <p className="text-sm text-amber-700">{error}</p>}
        <ul className="divide-y rounded-xl border bg-white">
          {items.length === 0 && !error && (
            <li className="px-4 py-6 text-sm text-slate-500">Noch keine Vokabeln.</li>
          )}
          {items.map((v) => (
            <li key={v.id} className="flex justify-between px-4 py-3 text-sm">
              <span className="font-medium">{v.word}</span>
              <span className="text-slate-600">{v.translation}</span>
            </li>
          ))}
        </ul>
      </div>
    </AuthGuard>
  );
}
