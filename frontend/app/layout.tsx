import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "LinguaStruct",
  description: "Strukturierte Sprachlern-Plattform – Deutsch & Englisch",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <AuthProvider>
          <Navbar />
          <main className="mx-auto min-h-[70vh] max-w-5xl px-4 py-8">{children}</main>
          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
            LinguaStruct · DE & EN · Grammatik-first
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
