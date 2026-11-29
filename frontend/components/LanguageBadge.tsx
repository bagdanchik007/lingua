export default function LanguageBadge({ code }: { code: string }) {
  const map: Record<string, string> = { de: "Deutsch", en: "Englisch" };
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
      {map[code] || code.toUpperCase()}
    </span>
  );
}
