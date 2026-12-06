"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";

type Fav = {
  id: number;
  vocabulary_id: number;
  vocabulary?: { word: string; translation: string };
};

export default function FavoritesPage() {
  const [items, setItems] = useState<Fav[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Fav[]>("/favorites/", { auth: true })
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, []);

  async function remove(id: number) {
    try {
      await apiFetch(`/favorites/${id}`, { method: "DELETE", auth: true });
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Löschen fehlgeschlagen");
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Favoriten" subtitle="Gespeicherte Vokabeln zum schnellen Wiederholen" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && items.length === 0 && (
        <EmptyState title="Noch keine Favoriten" description="Markiere Vokabeln in der Liste." />
      )}
      <ul className="mt-4 divide-y rounded-xl border bg-white dark:border-slate-700 dark:bg-slate-900">
        {items.map((f) => (
          <li key={f.id} className="flex items-center justify-between px-4 py-3 text-sm">
            <div>
              <p className="font-medium">{f.vocabulary?.word || `#${f.vocabulary_id}`}</p>
              <p className="text-slate-500">{f.vocabulary?.translation}</p>
            </div>
            <button
              type="button"
              onClick={() => remove(f.id)}
              className="text-xs text-red-600 hover:underline"
            >
              Entfernen
            </button>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
