"use client";

import { FormEvent, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import { apiFetch } from "@/lib/api";

type SearchResult = {
  grammar?: Array<{ id: number; title: string; slug: string }>;
  vocabulary?: Array<{ id: number; word: string; translation: string }>;
};

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<SearchResult>(
        `/search/?q=${encodeURIComponent(q.trim())}`,
        { auth: true }
      );
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Suche fehlgeschlagen");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Suche" subtitle="Grammatik & Vokabeln (DE/EN)" />
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Begriff eingeben…"
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        />
        <Button type="submit" disabled={loading}>
          {loading ? "…" : "Suchen"}
        </Button>
      </form>
      {error && (
        <div className="mt-3">
          <Alert variant="warning">{error}</Alert>
        </div>
      )}
      {result && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="mb-2 text-sm font-semibold">Grammatik</h2>
            <ul className="divide-y rounded-xl border bg-white dark:border-slate-700 dark:bg-slate-900">
              {(result.grammar || []).length === 0 && (
                <li className="px-3 py-4 text-sm text-slate-500">Keine Treffer</li>
              )}
              {(result.grammar || []).map((g) => (
                <li key={g.id} className="px-3 py-2 text-sm">
                  <a href={`/grammar/${g.id}`} className="font-medium">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-2 text-sm font-semibold">Vokabeln</h2>
            <ul className="divide-y rounded-xl border bg-white dark:border-slate-700 dark:bg-slate-900">
              {(result.vocabulary || []).length === 0 && (
                <li className="px-3 py-4 text-sm text-slate-500">Keine Treffer</li>
              )}
              {(result.vocabulary || []).map((v) => (
                <li key={v.id} className="flex justify-between px-3 py-2 text-sm">
                  <span className="font-medium">{v.word}</span>
                  <span className="text-slate-500">{v.translation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </AuthGuard>
  );
}
