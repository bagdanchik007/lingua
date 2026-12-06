"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import { useState } from "react";
import Alert from "@/components/Alert";

export default function SettingsPage() {
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const [exportData, setExportData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onExport() {
    setBusy(true);
    setError(null);
    try {
      const data = await apiFetch<Record<string, unknown>>("/export/me", { auth: true });
      setExportData(JSON.stringify(data, null, 2));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Export fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthGuard>
      <PageHeader title="Einstellungen" subtitle={user?.email || ""} />
      <div className="space-y-4">
        <Card title="Darstellung">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Design: <strong>{theme === "dark" ? "Dunkel" : "Hell"}</strong>
            </p>
            <Button variant="secondary" onClick={toggle}>
              Umschalten
            </Button>
          </div>
        </Card>

        <Card title="Datenexport (DSGVO)">
          <p className="mb-3 text-sm text-slate-600 dark:text-slate--300">
            Lade eine JSON-Zusammenfassung deiner Lern- und Profildaten herunter.
          </p>
          <Button onClick={onExport} disabled={busy}>
            {busy ? "Lade…" : "Daten exportieren"}
          </Button>
          {error && (
            <div className="mt-3">
              <Alert variant="error">{error}</Alert>
            </div>
          )}
          {exportData && (
            <pre className="mt-3 max-h-64 overflow-auto rounded-md bg-slate-100 p-3 text-xs dark:bg-slate-800">
              {exportData}
            </pre>
          )}
        </Card>
      </div>
    </AuthGuard>
  );
}
