"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import { STORAGE_KEYS, saveJson } from "@/lib/storage";

const steps = [
  {
    title: "Willkommen bei LinguaStruct",
    text: "Wir starten bewusst nur mit Deutsch und Englisch – klar, strukturiert, Grammatik-first.",
  },
  {
    title: "So lernst du",
    text: "Grammatik lesen, Vokabeln mit SRS wiederholen, kurze Übungen machen und optional mit der KI chatten.",
  },
  {
    title: "Dein Tagesziel",
    text: "Im Profil kannst du Minuten pro Tag festlegen. Streaks belohnen Regelmäßigkeit.",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const current = steps[step];

  function finish() {
    saveJson(STORAGE_KEYS.onboardingDone, true);
    router.push("/dashboard");
  }

  return (
    <AuthGuard>
      <div className="mx-auto max-w-md">
        <PageHeader title={current.title} subtitle={`Schritt ${step + 1} von ${steps.length}`} />
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm leading-relaxed text-slate-700">{current.text}</p>
          <div className="mt-6 flex justify-between gap-2">
            <Button
              variant="secondary"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Zurück
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Weiter</Button>
            ) : (
              <Button onClick={finish}>Zum Dashboard</Button>
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
