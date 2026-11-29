"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import { endSession, getActiveSession, startSession } from "@/lib/api";

export default function SessionPage() {
  const [session, setSession] = useState<{ id: number; is_active: boolean } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function refresh() {
    try {
      const s = await getActiveSession();
      setSession(s);
    } catch {
      setSession(null);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function onStart() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const s = await startSession();
      setSession(s as { id: number; is_active: boolean });
      setMessage("Session gestartet – viel Erfolg!");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Start fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  }

  async function onEnd() {
    if (!session) return;
    setBusy(true);
    setError(null);
    try {
      await endSession(session.id, 0);
      setSession(null);
      setMessage("Session beendet. Fortschritt wurde gespeichert.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Beenden fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthGuard>
      <PageHeader
        title="Lern-Session"
        subtitle="Fokus-Timer-Session – zählt für Tagesziel und Streak"
      />
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">
          Status:{" "}
          <strong>{session?.is_active ? `Aktiv (#${session.id})` : "Keine aktive Session"}</strong>
        </p>
        <div className="mt-4 flex gap-3">
          <Button onClick={onStart} disabled={busy || !!session?.is_active}>
            Start
          </Button>
          <Button variant="secondary" onClick={onEnd} disabled={busy || !session?.is_active}>
            Beenden
          </Button>
        </div>
      </div>
    </AuthGuard>
  );
}
