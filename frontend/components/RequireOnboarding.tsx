"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { STORAGE_KEYS, loadJson } from "@/lib/storage";

/** Leitet neue User einmalig zum Onboarding. */
export default function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading || !user) return;
    if (pathname === "/onboarding" || pathname === "/login" || pathname === "/register") return;
    const done = loadJson(STORAGE_KEYS.onboardingDone, false);
    if (!done) {
      router.replace("/onboarding");
    }
  }, [user, loading, pathname, router]);

  return <>{children}</>;
}
