"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import Spinner from "@/components/Spinner";
import Card from "@/components/Card";
import { getAdaptiveNext, getDashboard } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [adaptive, setAdaptive] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboard(), getAdaptiveNext().catch(() => null)])
      .then(([dash, ad]) => {
        setData(dash);
        setAdaptive(ad);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-slate-600">
            Hallo {user?.full_name || user?.email} · Fokus DE &amp; EN
          </p>
        </div>

        {loading && <Spinner />}
        {error && (
          <div className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {error} — Backend gestartet und geseedet?
          </div>
        )}

        {data && (
          <div className="grid gap-4 sm:grid-cols-3">
            <Card title="Streak">
              <p className="text-2xl font-semibold text-brand-800">
                {(data.streak as { current_streak?: number })?.current_streak ?? "–"}
              </p>
            </Card>
            <Card title="Heute (Min)">
              <p className="text-2xl font-semibold text-brand-800">
                {(data.today as { minutes_studied?: number })?.minutes_studied ?? 0}
              </p>
            </Card>
            <Card title="Tagesziel">
              <p className="text-2xl font-semibold text-brand-800">
                {(data.today as { goal_reached?: boolean })?.goal_reached ? "Erreicht" : "Offen"}
              </p>
            </Card>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Card title="Schnellstart">
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/review" className="font-medium">
                  SRS Vokabel-Review →
                </Link>
              </li>
              <li>
                <Link href="/exercises" className="font-medium">
                  Übungen starten →
                </Link>
              </li>
              <li>
                <Link href="/grammar" className="font-medium">
                  Grammatik ansehen →
                </Link>
              </li>
            </ul>
          </Card>
          <Card title="Adaptiv">
            <p className="text-sm text-slate-600">
              {(adaptive?.message as string) ||
                "Lerne weiter – Empfehlungen erscheinen mit mehr Übungsdaten."}
            </p>
            {adaptive?.focus && (
              <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                Fokus: {String(adaptive.focus)}
              </p>
            )}
          </Card>
        </div>
      </div>
    </AuthGuard>
  );
}
