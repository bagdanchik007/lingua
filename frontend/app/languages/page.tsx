"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import LanguageBadge from "@/components/LanguageBadge";
import { useAsync } from "@/hooks/useAsync";
import { getFocusLanguages } from "@/lib/api";

export default function LanguagesPage() {
  const { data, error, loading } = useAsync(() => getFocusLanguages(), []);
  const langs = data || [];

  return (
    <AuthGuard>
      <PageHeader
        title="Sprachen"
        subtitle="Aktueller Produktfokus: nur Deutsch und Englisch"
      />
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {langs.map((l) => (
          <li key={l.id} className="rounded-xl border bg-white p-5 shadow-sm">
            <LanguageBadge code={l.code} />
            <p className="mt-2 text-lg font-semibold text-slate-900">{l.name}</p>
            <p className="text-xs text-slate-500">Code: {l.code}</p>
          </li>
        ))}
      </ul>
      {langs.length === 0 && !loading && (
        <Alert variant="info">Keine Sprachen – bitte Backend seeden.</Alert>
      )}
    </AuthGuard>
  );
}
