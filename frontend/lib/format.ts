export function formatMinutes(n: number): string {
  if (!n || n < 1) return "0 min";
  if (n < 60) return `${n} min`;
  const h = Math.floor(n / 60);
  const m = n % 60;
  return m ? `${h}h ${m}min` : `${h}h`;
}

export function formatPercent(n: number): string {
  return `${Math.round(n)}%`;
}

export function shortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("de-DE");
  } catch {
    return iso;
  }
}
