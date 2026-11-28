"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { getGrammar } from "@/lib/api";

type Topic = { id: number; title: string; slug: string };

export default function GrammarPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getGrammar()
      .then((data) => setTopics(Array.isArray(data) ? data : []))
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"));
  }, []);

  return (
    <AuthGuard>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Grammatik</h1>
        <p className="text-sm text-slate-600">Deutsch &amp; Englisch – Themenübersicht</p>
        {error && <p className="text-sm text-amber-700">{error}</p>}
        <ul className="divide-y rounded-xl border bg-white">
          {topics.length === 0 && !error && (
            <li className="px-4 py-6 text-sm text-slate-500">Keine Themen geladen.</li>
          )}
          {topics.map((t) => (
            <li key={t.id} className="px-4 py-3">
              <p className="font-medium text-slate-900">{t.title}</p>
              <p className="text-xs text-slate-500">{t.slug}</p>
            </li>
          ))}
        </ul>
      </div>
    </AuthGuard>
  );
}
