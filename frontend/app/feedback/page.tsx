"use client";

import { FormEvent, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import { submitFeedback } from "@/lib/api";

export default function FeedbackPage() {
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("general");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setOk(false);
    setError(null);
    try {
      await submitFeedback(message, category);
      setOk(true);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler");
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Feedback" subtitle="Hilf uns, LinguaStruct zu verbessern" />
      {ok && <Alert variant="success">Danke – Feedback wurde gesendet.</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      <form onSubmit={onSubmit} className="mt-4 space-y-4 rounded-xl border bg-white p-6 shadow-sm">
        <label className="block text-sm">
          Kategorie
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          >
            <option value="general">Allgemein</option>
            <option value="bug">Bug</option>
            <option value="content">Inhalt</option>
            <option value="idea">Idee</option>
          </select>
        </label>
        <label className="block text-sm">
          Nachricht
          <textarea
            required
            minLength={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
        <Button type="submit">Senden</Button>
      </form>
    </AuthGuard>
  );
}
