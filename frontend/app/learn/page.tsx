"use client";

import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import LinkCard from "@/components/LinkCard";
import Section from "@/components/Section";

export default function LearnHubPage() {
  return (
    <AuthGuard>
      <PageHeader
        title="Lernen"
        subtitle="Alle Kernaktivitäten für Deutsch & Englisch an einem Ort"
      />
      <Section title="Heute">
        <div className="grid gap-3 sm:grid-cols-2">
          <LinkCard
            href="/review"
            title="Vokabel-Review"
            description="Fällige Karten mit Spaced Repetition"
          />
          <LinkCard
            href="/exercises"
            title="Übungen"
            description="Multiple Choice und Lückentexte"
          />
          <LinkCard
            href="/grammar"
            title="Grammatik"
            description="Themen mit Erklärungen"
          />
          <LinkCard
            href="/chat"
            title="KI-Chat"
            description="Free, Guided, Roleplay, Correction"
          />
          <LinkCard
            href="/speaking"
            title="SprechenOrt"
            description="Aussprache-Feedback (Text-Foundation)"
          />
          <LinkCard
            href="/session"
            title="Lern-Session"
            description="Fokusblock starten und beenden"
          />
        </div>
      </Section>
    </AuthGuard>
  );
}
