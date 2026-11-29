"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import Alert from "@/components/Alert";
import { getFocusLanguages, getGrammar } from "@/lib/api";

type Topic = { id: number; title: string; slug: string };

export default function GrammarPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const langs = await getFocusLanguages();
        const de = langs.find((l) => l.code === "de");
        const data = await getGrammar(de?.id);
        setTopics(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Fehler");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <AuthGuard>
      <PageHeader title="Grammatik" subtitle="Deutsch & Englisch – Themenübersicht" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && topics.length === 0 && !error && (
        <EmptyState title="Keine Themen" description="Backend seeden (Admin /seed)." />
      )}
      <ul className="divide-y rounded-xl border bg-white">
        {topics.map((t) => (
          <li key={t.id}>
            <Link href={`/grammar/${t.id}`} className="block px-4 py-3 hover:bg-slate-50">
              <p className="font-medium text-slate-900">{t.title}</p>
              <p className="text-xs text-slate-500">{t.slug}</p>
            </Link>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
