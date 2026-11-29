import { APP_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 py-6 text-center text-sm text-slate-500">
      {APP_NAME} · Deutsch &amp; Englisch · Grammatik-first
    </footer>
  );
}
