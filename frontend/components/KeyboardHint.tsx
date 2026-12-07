export default function KeyboardHint({ keys, label }: { keys: string; label: string }) {
  return (
    <p className="text-xs text-slate-400">
      <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-600 dark:bg-slate-800">
        {keys}
      </kbd>{" "}
      {label}
    </p>
  );
}
