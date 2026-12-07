"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";

type Result = {
  id: number;
  exercise_id: number;
  is_correct: boolean;
  user_answer?: string;
  xp_gained?: number;
  created_at?: string;
};

export default function HistoryPage() {
  const [items, setItems] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Result[] | { items: Result[] }>("/progress/results?limit=30", { auth: true })
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
        else if (data && Array.isArray((data as { items: Result[] }).items))
          setItems((data as { items: Result[] }).items);
        else setItems([]);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthGuard>
      <PageHeader title="Übungs-Historie" subtitle="Deine letzten Antworten" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && items.length === 0 && !error && (
        <EmptyState title="Noch keine Ergebnisse" description="Starte Übungen unter /exercises." />
      )}
      <ul className="mt-4 divide-y rounded-xl border bg-white dark:border-slate-700 dark:bg-slate-900">
        {items.map((r) => (
          <li key={r.id} className="flex items-center justify-between px-4 py-3 text-sm">
            <div>
              <p className="font-medium">Exercise #{r.exercise_id}</p>
              <p className="text-xs text-slate-500">{r.user_answer || "–"}</p>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                r.is_correct ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {r.is_correct ? "Richtig" : "Falsch"}
              {typeof r.xp_gained === "number" ? ` · +${r.xp_gained} XP` : ""}
            </span>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
