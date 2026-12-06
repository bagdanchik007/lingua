"use client";

export default function StreakBanner({
  current,
  longest,
}: {
  current: number;
  longest?: number;
}) {
  if (!current && !longest) return null;
  return (
    <div className="rounded-xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-3 text-sm dark:border-orange-900 dark:from-orange-950/40 dark:to-amber-950/40">
      <p className="font-semibold text-orange-900 dark:text-orange-200">
        🔥 {current} Tage Streak
      </p>
      {typeof longest === "number" && (
        <p className="text-xs text-orange-700/80 dark:text-orange-300/80">
          Rekord: {longest} Tage
        </p>
      )}
    </div>
  );
}
