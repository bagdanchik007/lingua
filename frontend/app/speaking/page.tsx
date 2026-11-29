"use client";

import { FormEvent, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import LanguageBadge from "@/components/LanguageBadge";
import { evaluateSpeaking } from "@/lib/api";

export default function SpeakingPage() {
  const [reference, setReference] = useState("Guten Tag, wie geht es Ihnen?");
  const [transcript, setTranscript] = useState("");
  const [lang, setLang] = useState("de");
  const [result, setResult] = useState<{ score: number; feedback: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await evaluateSpeaking(reference, transcript || undefined, lang);
      setResult({ score: res.score, feedback: res.feedback });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthGuard>
      <PageHeader
        title="SprechenOrt"
        subtitle="Text-basiert zuerst – später Speech-to-Text"
      />
      <div className="mb-3">
        <LanguageBadge code={lang} />
      </div>
      {error && <Alert variant="error">{error}</Alert>}
      <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
        <label className="block text-sm">
          Sprache
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          >
            <option value="de">Deutsch</option>
            <option value="en">Englisch</option>
          </select>
        </label>
        <label className="block text-sm">
          Referenzsatz
          <textarea
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          Dein Transkript (optional)
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Was du gesagt hast…"
          />
        </label>
        <Button type="submit" disabled={busy}>
          {busy ? "Bewerte…" : "Bewerten"}
        </Button>
      </form>
      {result && (
        <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 p-4">
          <p className="font-semibold">Score: {(result.score * 100).toFixed(0)}%</p>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{result.feedback}</p>
        </div>
      )}
    </AuthGuard>
  );
}
