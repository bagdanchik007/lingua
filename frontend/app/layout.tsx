import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import RequireOnboarding from "@/components/RequireOnboarding";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Strukturierte Sprachlern-Plattform – Deutsch & Englisch",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="flex min-h-screen flex-col pb-16 md:pb-0">
        <AuthProvider>
          <RequireOnboarding>
            <Navbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
            <Footer />
            <MobileNav />
          </RequireOnboarding>
        </AuthProvider>
      </body>
    </html>
  );
}
