import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | ResponFlow Lite",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl flex-1 px-4 py-12">
      <Link href="/" className="text-sm text-emerald-700 hover:underline">
        ← Home
      </Link>
      <h1 className="mt-4 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Last updated: 21 March 2026 · Pilot / MVP scope
      </p>
      <article className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Service
        </h2>
        <p>
          ResponFlow Lite is an early-stage web tool to help you track leads and
          follow-ups. It is not a law firm, accountant, or WhatsApp
          replacement. Features may change or break during the pilot.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Your responsibilities
        </h2>
        <p>
          You are responsible for the accuracy of data you enter, compliance
          with PDPA / marketing consent rules when messaging leads, and how you
          use copied templates on WhatsApp or other channels.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Disclaimer
        </h2>
        <p>
          The service is provided “as is” without warranties. We are not liable
          for lost revenue, missed follow-ups, or third-party service outages.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Acceptable use
        </h2>
        <p>
          Do not misuse the product for spam, harassment, or unlawful activity.
          We may suspend access that puts the platform or other users at risk.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Contact
        </h2>
        <p>
          <a href="mailto:support@example.com" className="text-emerald-700">
            support@example.com
          </a>
        </p>
        <p className="text-xs text-zinc-500">
          Replace placeholder contacts and have these terms reviewed before
          commercial launch.
        </p>
      </article>
    </main>
  );
}
