"use client";

import { useCallback, useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import KeyboardHint from "@/components/KeyboardHint";
import { getDueVocabulary, reviewVocabulary } from "@/lib/api";

type DueItem = {
  id: number;
  vocabulary_id: number;
  vocabulary?: { word: string; translation: string };
};

export default function ReviewPage() {
  const [queue, setQueue] = useState<DueItem[]>([]);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDueVocabulary(15);
      setQueue(Array.isArray(data) ? data : []);
      setIndex(0);
      setShowAnswer(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Fehler beim Laden");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const current = queue[index];

  async function rate(quality: number) {
    if (!current) return;
    try {
      await reviewVocabulary(current.vocabulary_id, quality);
      setDone((d) => d + 1);
      setShowAnswer(false);
      if (index + 1 >= queue.length) {
        setQueue([]);
      } else {
        setIndex((i) => i + 1);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Review fehlgeschlagen");
    }
  }

  return (
    <AuthGuard>
      <div className="mx-auto max-w-lg space-y-4">
        <div>
          <h1 className="text-2xl font-bold">Vokabel-Review (SRS)</h1>
          <p className="text-sm text-slate-600">Bewerte, wie gut du das Wort konntest (0–5).</p>
        <KeyboardHint keys="0-5" label="Qualität nach dem Aufdecken" />
        </div>

        {loading && <Spinner />}
        {error && <p className="text-sm text-amber-700">{error}</p>}

        {!loading && !current && (
          <EmptyState
            title="Keine fälligen Vokabeln"
            description="Super – entweder alles gelernt oder noch keine Vokabeln im System. Seed im Backend ausführen."
          />
        )}

        {current && (
          <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Karte {index + 1} / {queue.length} · erledigt {done}
            </p>
            <p className="mt-4 text-3xl font-semibold text-brand-900">
              {current.vocabulary?.word || `Vokabel #${current.vocabulary_id}`}
            </p>
            {showAnswer ? (
              <p className="mt-3 text-lg text-slate-700">
                {current.vocabulary?.translation || "—"}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setShowAnswer(true)}
                className="mt-6 rounded-lg bg-slate-100 px-4 py-2 text-sm hover:bg-slate-200"
              >
                Antwort zeigen
              </button>
            )}

            {showAnswer && (
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {[0, 1, 2, 3, 4, 5].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => rate(q)}
                    className="h-10 w-10 rounded-full border border-brand-200 text-sm font-medium hover:bg-brand-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
