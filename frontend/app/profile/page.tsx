"use client";

import { FormEvent, useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Card from "@/components/Card";
import { getMe, updateMe } from "@/lib/api";
import { changePassword } from "@/lib/api-extras";
import { useAuth } from "@/lib/auth";

export default function ProfilePage() {
  const { refreshUser } = useAuth();
  const [fullName, setFullName] = useState("");
  const [lang, setLang] = useState("de");
  const [goal, setGoal] = useState(15);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);

  useEffect(() => {
    getMe()
      .then((me) => {
        setFullName(me.full_name || "");
        setLang(me.preferred_language_code || "de");
        setGoal(me.daily_goal_minutes || 15);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"));
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await updateMe({
        full_name: fullName || undefined,
        preferred_language_code: lang,
        daily_goal_minutes: goal,
      });
      await refreshUser();
      setMessage("Profil gespeichert.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Speichern fehlgeschlagen");
    }
  }

  async function onPassword(e: FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    try {
      await changePassword(currentPw, newPw);
      setPwMsg("Passwort geändert.");
      setCurrentPw("");
      setNewPw("");
    } catch (err) {
      setPwMsg(err instanceof Error ? err.message : "Passwort ändern fehlgeschlagen");
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Profil" subtitle="Persönliche Einstellungen · DE & EN" />
      <div className="mx-auto max-w-md space-y-4">
        <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="error">{error}</Alert>}
          <label className="block text-sm">
            Anzeigename
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950"
            />
          </label>
          <label className="block text-sm">
            Bevorzugte Sprache
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950"
            >
              <option value="de">Deutsch</option>
              <option value="en">Englisch</option>
            </select>
          </label>
          <label className="block text-sm">
            Tagesziel (Minuten)
            <input
              type="number"
              min={5}
              max={180}
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-brand-600 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Speichern
          </button>
        </form>

        <Card title="Passwort ändern">
          <form onSubmit={onPassword} className="space-y-3">
            {pwMsg && <Alert variant="info">{pwMsg}</Alert>}
            <input
              type="password"
              placeholder="Aktuelles Passwort"
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950"
              required
            />
            <input
              type="password"
              placeholder="Neues Passwort (min. 8)"
              minLength={8}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950"
              required
            />
            <button
              type="submit"
              className="w-full rounded-md bg-slate-900 py-2 text-sm text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Passwort aktualisieren
            </button>
          </form>
        </Card>
      </div>
    </AuthGuard>
  );
}
