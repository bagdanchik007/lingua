"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";

const items = [
  { href: "/dashboard", label: "Home" },
  { href: "/review", label: "Review" },
  { href: "/exercises", label: "Üben" },
  { href: "/chat", label: "Chat" },
  { href: "/profile", label: "Profil" },
  { href: "/help", label: "Hilfe" },
];

export default function MobileNav() {
  const { user } = useAuth();
  const pathname = usePathname();
  if (!user) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <ul className="mx-auto flex max-w-lg items-center justify-between px-2 py-2 text-[11px]">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-md px-3 py-2 ${
                  active ? "font-semibold text-brand-700" : "text-slate-600"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
