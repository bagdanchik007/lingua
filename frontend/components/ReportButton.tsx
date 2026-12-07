"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/lib/toast";

export default function ReportButton({
  resourceType,
  resourceId,
}: {
  resourceType: string;
  resourceId: number;
}) {
  const { push } = useToast();
  const [busy, setBusy] = useState(false);

  async function report() {
    setBusy(true);
    try {
      await apiFetch("/reports/", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          resource_type: resourceType,
          resource_id: resourceId,
          reason: "content_issue",
          details: "Gemeldet über UI",
        }),
      });
      push("Inhalt gemeldet. Danke!", "success");
    } catch (e) {
      push(e instanceof Error ? e.message : "Melden fehlgeschlagen", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={report}
      className="text-xs text-slate-400 hover:text-red-600"
    >
      Inhalt melden
    </button>
  );
}
