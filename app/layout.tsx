import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResponFlow Lite",
  description:
    "Lightweight web CRM for Malaysian SMEs — follow up WhatsApp leads on time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        <footer className="border-t border-zinc-200 bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Privacy
            </Link>
            <span aria-hidden className="text-zinc-300 dark:text-zinc-600">
              ·
            </span>
            <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Terms
            </Link>
            <span aria-hidden className="text-zinc-300 dark:text-zinc-600">
              ·
            </span>
            <a
              href="mailto:support@example.com"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Support
            </a>
          </nav>
          <p className="mt-2 text-xs text-zinc-500">
            ResponFlow Lite — pilot MVP. Not legal or financial advice.
          </p>
        </footer>
      </body>
    </html>
  );
}
