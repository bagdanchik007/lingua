"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";
import { getFocusLanguages, getVocabulary } from "@/lib/api";
import { addFavorite } from "@/lib/api-extras";

type Vocab = { id: number; word: string; translation: string };

export default function VocabularyPage() {
  const [items, setItems] = useState<Vocab[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [langCode, setLangCode] = useState("de");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const langs = await getFocusLanguages();
        const lang = langs.find((l) => l.code === langCode) || langs[0];
        if (!lang) {
          setError("Keine Sprache – bitte Backend seeden.");
          return;
        }
        const data = await getVocabulary(lang.id);
        setItems(data.items || []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Fehler");
      } finally {
        setLoading(false);
      }
    })();
  }, [langCode]);

  async function fav(id: number) {
    setMsg(null);
    try {
      await addFavorite(id);
      setMsg("Zu Favoriten hinzugefügt.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Favorit fehlgeschlagen");
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Vokabeln" subtitle="Deutsch & Englisch · Favoriten & Review" />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          value={langCode}
          onChange={(e) => setLangCode(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-900"
        >
          <option value="de">Deutsch</option>
          <option value="en">Englisch</option>
        </select>
        <Link href="/review">
          <Button variant="secondary">Zum Review</Button>
        </Link>
        <Link href="/favorites">
          <Button variant="ghost">Favoriten</Button>
        </Link>
      </div>
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {msg && <Alert variant="info">{msg}</Alert>}
      {!loading && items.length === 0 && !error && (
        <EmptyState title="Keine Vokabeln" description="Admin-Seed im Backend ausführen." />
      )}
      <ul className="divide-y rounded-xl border bg-white dark:border-slate-700 dark:bg-slate-900">
        {items.map((v) => (
          <li key={v.id} className="flex items-center justify-between gap-2 px-4 py-3 text-sm">
            <div>
              <span className="font-medium">{v.word}</span>
              <span className="ml-2 text-slate-500">{v.translation}</span>
            </div>
            <button
              type="button"
              onClick={() => fav(v.id)}
              className="text-xs text-brand-600 hover:underline"
            >
              ★ Merken
            </button>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
