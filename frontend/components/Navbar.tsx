"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-brand-700">
          LinguaStruct
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          {!loading && user ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/grammar">Grammatik</Link>
              <Link href="/vocabulary">Vokabeln</Link>
              <Link href="/review">Review</Link>
              <Link href="/exercises">Übungen</Link>
              <Link href="/profile">Profil</Link>
              <span className="hidden text-slate-500 sm:inline">
                {user.full_name || user.email}
              </span>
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
