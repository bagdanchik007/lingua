"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import ThemeToggle from "@/components/ThemeToggle";

const primary = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/learn", label: "Lernen" },
  { href: "/grammar", label: "Grammatik" },
  { href: "/vocabulary", label: "Vokabeln" },
  { href: "/review", label: "Review" },
  { href: "/exercises", label: "Übungen" },
  { href: "/chat", label: "Chat" },
  { href: "/profile", label: "Profil" },
];

const more = [
  { href: "/languages", label: "Sprachen" },
  { href: "/lessons", label: "Lektionen" },
  { href: "/speaking", label: "Sprechen" },
  { href: "/session", label: "Session" },
  { href: "/leaderboard", label: "Ranking" },
  { href: "/achievements", label: "Awards" },
  { href: "/notifications", label: "Inbox" },
  { href: "/feedback", label: "Feedback" },
  { href: "/favorites", label: "Favoriten" },
  { href: "/search", label: "Suche" },
  { href: "/settings", label: "Settings" },
  { href: "/history", label: "Historie" },
  { href: "/social", label: "Partner" },
  { href: "/help", label: "Hilfe" },
];

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-brand-700">
          LinguaStruct
        </Link>
        <nav className="hidden flex-wrap items-center gap-2 text-sm md:flex">
          {!loading && user ? (
            <>
              {primary.map((l) => (
                <Link key={l.href} href={l.href} className="rounded px-1.5 py-1 hover:bg-slate-100">
                  {l.label}
                </Link>
              ))}
              <details className="relative">
                <summary className="cursor-pointer list-none rounded px-1.5 py-1 hover:bg-slate-100">
                  Mehr
                </summary>
                <div className="absolute right-0 z-20 mt-1 min-w-[10rem] rounded-md border bg-white py-1 shadow-lg">
                  {more.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="block px-3 py-1.5 text-sm hover:bg-slate-50"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </details>
              <ThemeToggle />
              <button
                type="button"
                onClick={logout}
                className="rounded-md bg-slate-100 px-3 py-1.5 hover:bg-slate-200 dark:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link
                href="/register"
                className="rounded-md bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700"
              >
                Registrieren
              </Link>
            </>
          )}
        </nav>
        {!loading && !user && (
          <nav className="flex gap-2 text-sm md:hidden">
            <Link href="/login">Login</Link>
            <Link href="/register">Registrieren</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
