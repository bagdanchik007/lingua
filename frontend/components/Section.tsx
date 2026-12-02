import { ReactNode } from "react";

export default function Section({
  title,
  children,
  action,
}: {
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="space-y-3">
      {(title || action) && (
        <div className="flex items-center justify-between gap-2">
          {title ? <h2 className="text-sm font-semibold text-slate-800">{title}</h2> : <span />}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
