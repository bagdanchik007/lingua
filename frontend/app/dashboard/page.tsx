"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import Card from "@/components/Card";
import Section from "@/components/Section";
import LinkCard from "@/components/LinkCard";
import StatBadge from "@/components/StatBadge";
import ProgressBar from "@/components/ProgressBar";
import StreakBanner from "@/components/StreakBanner";
import DailyTip from "@/components/DailyTip";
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

  const today = data?.today as
    | { minutes_studied?: number; goal_reached?: boolean; goal_minutes?: number }
    | undefined;
  const minutes = today?.minutes_studied ?? 0;
  const goal = today?.goal_minutes ?? user?.daily_goal_minutes ?? 15;

  return (
    <AuthGuard>
      <PageHeader
        title="Dashboard"
        subtitle={`Hallo ${user?.full_name || user?.email || ""} · Fokus DE & EN`}
      />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}

      {data && (
        <div className="space-y-6">
          <DailyTip />
          <StreakBanner
            current={(data.streak as { current_streak?: number })?.current_streak ?? 0}
            longest={(data.streak as { longest_streak?: number })?.longest_streak}
          />
          <div className="grid grid-cols-3 gap-3">
            <StatBadge
              label="Streak"
              value={(data.streak as { current_streak?: number })?.current_streak ?? "–"}
            />
            <StatBadge label="Heute" value={`${minutes} min`} />
            <StatBadge label="Ziel" value={today?.goal_reached ? "OK" : "Offen"} />
          </div>

          <Card title="Tagesfortschritt">
            <ProgressBar value={minutes} max={goal || 15} />
            <p className="mt-2 text-xs text-slate-500">
              {minutes} / {goal} Minuten
            </p>
          </Card>

          <Section title="Schnellstart">
            <div className="grid gap-3 sm:grid-cols-2">
              <LinkCard href="/review" title="Review" description="SRS Vokabeln üben" />
              <LinkCard href="/exercises" title="Übungen" description="Grammatik trainieren" />
              <LinkCard href="/learn" title="Lern-Hub" description="Alle Aktivitäten" />
              <LinkCard href="/chat" title="KI-Chat" description="Konversation üben" />
            </div>
          </Section>

          <Card title="Adaptive Empfehlung">
            <p className="text-sm text-slate-600">
              {(adaptive?.message as string) ||
                "Mit mehr Übungen erscheinen hier personalisierte Tipps."}
            </p>
            {adaptive?.focus && (
              <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                Fokus: {String(adaptive.focus)}
              </p>
            )}
          </Card>
        </div>
      )}
    </AuthGuard>
  );
}
