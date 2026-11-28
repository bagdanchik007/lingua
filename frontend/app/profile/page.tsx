"use client";

import { FormEvent, useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { getMe, updateMe } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function ProfilePage() {
  const { refreshUser } = useAuth();
  const [fullName, setFullName] = useState("");
  const [lang, setLang] = useState("de");
  const [goal, setGoal] = useState(15);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <AuthGuard>
      <div className="mx-auto max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Profil</h1>
        <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
          {message && <p className="text-sm text-green-700">{message}</p>}
          {error && <p className="text-sm text-red-700">{error}</p>}
          <label className="block text-sm">
            <span className="text-slate-700">Anzeigename</span>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-700">Bevorzugte Sprache (UI/Fokus)</span>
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
            <span className="text-slate-700">Tagesziel (Minuten)</span>
            <input
              type="number"
              min={5}
              max={180}
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-brand-600 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Speichern
          </button>
        </form>
      </div>
    </AuthGuard>
  );
}
