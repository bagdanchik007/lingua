"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import { checkExercise, getExercises, getFocusLanguages } from "@/lib/api";
import { useToast } from "@/lib/toast";

type Ex = {
  id: number;
  exercise_type: string;
  prompt: string;
  alternatives?: { options?: string[] } | null;
  difficulty: number;
};

export default function ExercisesPage() {
  const { push } = useToast();
  const [list, setList] = useState<Ex[]>([]);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<{
    is_correct: boolean;
    correct_answer: string;
    explanation?: string | null;
    xp_gained: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const langs = await getFocusLanguages();
        const de = langs.find((l) => l.code === "de");
        const data = await getExercises(de?.id);
        setList(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Fehler");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const current = list[idx];

  async function submit() {
    if (!current || !answer.trim()) return;
    try {
      const res = await checkExercise(current.id, answer.trim());
      setResult(res);
      push(res.is_correct ? `Richtig! +${res.xp_gained} XP` : "Leider falsch", res.is_correct ? "success" : "error");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Prüfung fehlgeschlagen");
    }
  }

  function next() {
    setResult(null);
    setAnswer("");
    setIdx((i) => i + 1);
  }

  return (
    <AuthGuard>
      <div className="mx-auto max-w-lg space-y-4">
        <h1 className="text-2xl font-bold">Übungen</h1>
        <p className="text-sm text-slate-600">Deutsch zuerst · Multiple Choice / Freitext</p>

        {loading && <Spinner />}
        {error && <p className="text-sm text-amber-700">{error}</p>}
        {!loading && !current && (
          <EmptyState
            title="Keine Übungen"
            description="Im Backend Seed ausführen (Admin /seed), damit Beispiel-Übungen existieren."
          />
        )}

        {current && (
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-xs text-slate-400">
              {current.exercise_type} · Schwierigkeit {current.difficulty}
            </p>
            <p className="mt-3 text-lg font-medium text-slate-900">{current.prompt}</p>

            {current.alternatives?.options && current.alternatives.options.length > 0 ? (
              <div className="mt-4 space-y-2">
                {current.alternatives.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswer(opt)}
                    className={`block w-full rounded-lg border px-3 py-2 text-left text-sm ${
                      answer === opt
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <input
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="mt-4 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                placeholder="Antwort eingeben"
              />
            )}

            {!result ? (
              <button
                type="button"
                onClick={submit}
                className="mt-4 w-full rounded-md bg-brand-600 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                Prüfen
              </button>
            ) : (
              <div className="mt-4 space-y-2">
                <p
                  className={`rounded-md px-3 py-2 text-sm ${
                    result.is_correct ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                  }`}
                >
                  {result.is_correct ? "Richtig!" : "Leider falsch."} Lösung:{" "}
                  <strong>{result.correct_answer}</strong> · +{result.xp_gained} XP
                </p>
                {result.explanation && (
                  <p className="text-sm text-slate-600">{result.explanation}</p>
                )}
                <button
                  type="button"
                  onClick={next}
                  className="w-full rounded-md bg-slate-900 py-2 text-sm text-white"
                >
                  Weiter
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
