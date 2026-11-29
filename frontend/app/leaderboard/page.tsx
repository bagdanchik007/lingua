"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import { useAsync } from "@/hooks/useAsync";
import { getLeaderboard } from "@/lib/api";

export default function LeaderboardPage() {
  const { data, error, loading } = useAsync(() => getLeaderboard(20), []);
  const items = data?.items || [];

  return (
    <AuthGuard>
      <PageHeader title="Leaderboard" subtitle="XP-Rangliste (DE & EN Lerner)" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && items.length === 0 && (
        <EmptyState title="Noch keine Einträge" description="Sammle XP durch Übungen und Reviews." />
      )}
      <ol className="mt-4 divide-y rounded-xl border bg-white">
        {items.map((row) => (
          <li key={row.rank} className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="font-medium">
              #{row.rank} {row.display_name}
            </span>
            <span className="text-brand-700">{row.total_xp} XP</span>
          </li>
        ))}
      </ol>
    </AuthGuard>
  );
}
