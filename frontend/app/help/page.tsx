"use client";

import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Link from "next/link";

const faq = [
  {
    q: "Welche Sprachen gibt es?",
    a: "Aktuell bewusst nur Deutsch und Englisch – klarer Fokus statt zu vieler halbfertiger Sprachen.",
  },
  {
    q: "Was ist SRS-Review?",
    a: "Spaced Repetition: Vokabeln kommen in steigenden Abständen wieder, je nachdem wie gut du sie konntest (0–5).",
  },
  {
    q: "Wie starte ich richtig?",
    a: "Registrieren → Onboarding → Dashboard → Review oder Übungen. Optional KI-Chat und SprechenOrt.",
  },
  {
    q: "Wo seede ich Daten?",
    a: "Backend /docs → Login → POST /api/v1/admin/seed",
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Hilfe" subtitle="Kurzüberblick zu LinguaStruct" />
      <Card title="Schnelllinks">
        <ul className="space-y-1 text-sm">
          <li>
            <Link href="/learn">Lern-Hub</Link>
          </li>
          <li>
            <Link href="/review">Vokabel-Review</Link>
          </li>
          <li>
            <Link href="/exercises">Übungen</Link>
          </li>
          <li>
            <Link href="/chat">KI-Chat</Link>
          </li>
          <li>
            <Link href="/settings">Einstellungen</Link>
          </li>
        </ul>
      </Card>
      <div className="space-y-3">
        {faq.map((item) => (
          <Card key={item.q} title={item.q}>
            <p className="text-sm text-slate-600 dark:text-slate-300">{item.a}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
