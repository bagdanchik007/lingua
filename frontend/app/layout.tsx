import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";
import { ToastProvider } from "@/lib/toast";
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
    <html lang="de" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100 pb-16 md:pb-0">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <RequireOnboarding>
                <Navbar />
                <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
                <Footer />
                <MobileNav />
              </RequireOnboarding>
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
