"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import { getAchievements, getMyAchievements } from "@/lib/api";

type Achievement = {
  id: number;
  code: string;
  title: string;
  description: string;
};

export default function AchievementsPage() {
  const [all, setAll] = useState<Achievement[]>([]);
  const [mine, setMine] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getAchievements(), getMyAchievements()])
      .then(([a, m]) => {
        setAll(a);
        setMine(new Set(m.map((x) => x.achievement_id)));
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthGuard>
      <PageHeader title="Achievements" subtitle="Belohnungen fürs regelmäßige Lernen" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {all.map((a) => {
          const unlocked = mine.has(a.id);
          return (
            <li
              key={a.id}
              className={`rounded-xl border p-4 ${
                unlocked ? "border-brand-300 bg-brand-50" : "border-slate-200 bg-white opacity-70"
              }`}
            >
              <p className="font-semibold text-slate-900">{a.title}</p>
              <p className="mt-1 text-sm text-slate-600">{a.description}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                {unlocked ? "Freigeschaltet" : "Gesperrt"} · {a.code}
              </p>
            </li>
          );
        })}
      </ul>
    </AuthGuard>
  );
}
