/** Kleine Helper für localStorage (nur Client). */

export function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
}

export const STORAGE_KEYS = {
  onboardingDone: "ls_onboarding_done",
  lastLanguageCode: "ls_last_language",
} as const;
