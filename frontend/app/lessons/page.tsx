"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import { useAsync } from "@/hooks/useAsync";
import { getFocusLanguages, getLessons } from "@/lib/api";

export default function LessonsPage() {
  const { data, error, loading } = useAsync(async () => {
    const langs = await getFocusLanguages();
    const de = langs.find((l) => l.code === "de");
    return getLessons(de?.id);
  }, []);
  const lessons = data || [];

  return (
    <AuthGuard>
      <PageHeader title="Lektionen" subtitle="Geordnete Lerneinheiten (DE zuerst)" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && lessons.length === 0 && (
        <EmptyState
          title="Noch keine Lektionen"
          description="Backend kann später Lektionen seeden."
        />
      )}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {lessons.map((l) => (
          <li key={l.id} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="font-semibold text-slate-900">{l.title}</p>
            <p className="mt-1 text-sm text-slate-600">{l.description || l.slug}</p>
            <p className="mt-2 text-xs text-slate-400">ca. {l.estimated_minutes} Min.</p>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
