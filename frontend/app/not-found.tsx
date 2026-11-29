import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">Seite nicht gefunden.</p>
      <Link href="/" className="mt-4 inline-block text-brand-600">
        Zur Startseite
      </Link>
    </div>
  );
}
