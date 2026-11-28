import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8 py-8">
      <section className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-14 text-white shadow-lg">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          LinguaStruct
        </h1>
        <p className="mt-3 max-w-xl text-brand-100">
          Strukturiertes Sprachenlernen mit klaren CEFR-Niveaus, echter Grammatik
          und intelligentem Vokabeltraining. Zuerst: <strong>Deutsch &amp; Englisch</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50"
          >
            Kostenlos starten
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-white/40 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
          >
            Einloggen
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Grammatik-first",
            text: "Erklärungen und Übungen statt nur Gamification.",
          },
          {
            title: "Klare Niveaus",
            text: "CEFR mit Unterstufen – du weißt immer, wo du stehst.",
          },
          {
            title: "SRS Vokabeln",
            text: "Spaced Repetition für langfristiges Behalten.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="font-semibold text-brand-800">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{card.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
