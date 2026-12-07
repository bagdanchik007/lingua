"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import { getGrammarTopic } from "@/lib/api";
import ReportButton from "@/components/ReportButton";

export default function GrammarDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [topic, setTopic] = useState<{
    id: number;
    title: string;
    slug: string;
    explanation?: string;
    examples?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getGrammarTopic(id)
      .then(setTopic)
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <AuthGuard>
      <Link href="/grammar" className="text-sm text-brand-600">
        ← Zurück zur Liste
      </Link>
      {loading && <Spinner />}
      {error && <Alert variant="warning">{error}</Alert>}
      {topic && (
        <div className="mt-4 space-y-4">
          <PageHeader title={topic.title} subtitle={topic.slug} />
          <article className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800">Erklärung</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
              {topic.explanation || "Keine Erklärung hinterlegt."}
            </p>
            {topic.examples && (
              <>
                <h2 className="mt-6 text-sm font-semibold text-slate-800">Beispiele</h2>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                  {topic.examples}
                </p>
              </>
            )}
                      <div className="mt-4">
              <ReportButton resourceType="grammar" resourceId={topic.id} />
            </div>
          </article>
        </div>
      )}
    </AuthGuard>
  );
}
