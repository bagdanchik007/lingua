"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";
import { useAsync } from "@/hooks/useAsync";
import { getNotifications, markNotificationRead } from "@/lib/api";

export default function NotificationsPage() {
  const { data, error, loading, reload } = useAsync(() => getNotifications(false), []);
  const items = data || [];

  async function markRead(id: number) {
    await markNotificationRead(id);
    reload();
  }

  return (
    <AuthGuard>
      <PageHeader title="Benachrichtigungen" subtitle="System & Achievements" />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {!loading && items.length === 0 && (
        <EmptyState title="Keine Benachrichtigungen" />
      )}
      <ul className="mt-4 space-y-2">
        {items.map((n) => (
          <li
            key={n.id}
            className={`rounded-xl border p-4 ${n.is_read ? "bg-white" : "border-brand-200 bg-brand-50"}`}
          >
            <p className="font-medium text-slate-900">{n.title}</p>
            <p className="mt-1 text-sm text-slate-600">{n.body}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-slate-400">{n.category}</span>
              {!n.is_read && (
                <Button variant="ghost" onClick={() => markRead(n.id)}>
                  Als gelesen
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </AuthGuard>
  );
}
