"use client";

import { FormEvent, useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import Spinner from "@/components/Spinner";
import { apiFetch } from "@/lib/api";

type RequestRow = {
  id: number;
  user_id: number;
  language_code: string;
  level_cefr: string | null;
  message: string | null;
  status: string;
};

export default function SocialPage() {
  const [items, setItems] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [lang, setLang] = useState("de");
  const [level, setLevel] = useState("A2");
  const [info, setInfo] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const data = await apiFetch<RequestRow[]>(
        `/social/partner-requests?language_code=${lang}`,
        { auth: true }
      );
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Fehler");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  async function createRequest(e: FormEvent) {
    e.preventDefault();
    setInfo(null);
    setError(null);
    try {
      await apiFetch("/social/partner-requests", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          language_code: lang,
          level_cefr: level,
          message: message || null,
        }),
      });
      setInfo("Anfrage erstellt.");
      setMessage("");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erstellen fehlgeschlagen");
    }
  }

  async function match(id: number) {
    try {
      await apiFetch(`/social/partner-requests/${id}/match`, {
        method: "POST",
        auth: true,
      });
      setInfo("Match erstellt.");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Match fehlgeschlagen");
    }
  }

  return (
    <AuthGuard>
      <PageHeader
        title="Practice Partner"
        subtitle="Foundation für echte Gespräche · DE & EN"
      />
      {info && <Alert variant="success">{info}</Alert>}
      {error && <Alert variant="warning">{error}</Alert>}

      <form
        onSubmit={createRequest}
        className="mt-4 space-y-3 rounded-xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex flex-wrap gap-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="rounded-md border px-2 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-950"
          >
            <option value="de">Deutsch</option>
            <option value="en">Englisch</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-md border px-2 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-950"
          >
            {["A1", "A2", "B1", "B2"].map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Kurze Nachricht (optional)"
          className="w-full rounded-md border px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950"
        />
        <Button type="submit">Anfrage erstellen</Button>
      </form>

      <h2 className="mt-6 text-sm font-semibold">Offene Anfragen</h2>
      {loading && <Spinner />}
      {!loading && items.length === 0 && (
        <EmptyState title="Keine offenen Anfragen" description="Sei der Erste." />
      )}
      <ul className="mt-2 space-y-2">
        {items.map((r) => (
          <li
            key={r.id}
            className="flex items-center justify-between rounded-xl border bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <div>
              <p className="font-medium">
                #{r.id} · {r.language_code.toUpperCase()} · {r.level_cefr || "–"}
              </p>
              <p className="text-slate-500">{r.message || "Keine Nachricht"}</p>
            </div>
            {r.status === "open" && (
              <Button variant="secondary" onClick={() => match(r.id)}>
                Match
              </Button>
            )}
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
