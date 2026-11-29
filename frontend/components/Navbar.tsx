"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/languages", label: "Sprachen" },
  { href: "/grammar", label: "Grammatik" },
  { href: "/vocabulary", label: "Vokabeln" },
  { href: "/review", label: "Review" },
  { href: "/exercises", label: "Übungen" },
  { href: "/lessons", label: "Lektionen" },
  { href: "/chat", label: "Chat" },
  { href: "/speaking", label: "Sprechen" },
  { href: "/session", label: "Session" },
  { href: "/leaderboard", label: "Ranking" },
  { href: "/achievements", label: "Awards" },
  { href: "/notifications", label: "Inbox" },
  { href: "/feedback", label: "Feedback" },
  { href: "/profile", label: "Profil" },
];

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-brand-700">
          LinguaStruct
        </Link>
        <nav className="flex max-w-full flex-wrap items-center gap-2 text-xs sm:text-sm">
          {!loading && user ? (
            <>
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded px-1.5 py-1 hover:bg-slate-100">
                  {l.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={logout}
                className="rounded-md bg-slate-100 px-3 py-1.5 hover:bg-slate-200"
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
      </div>
    </header>
  );
}
