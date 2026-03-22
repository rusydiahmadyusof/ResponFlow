import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | ResponFlow Lite",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl flex-1 px-4 py-12">
      <Link href="/" className="text-sm text-emerald-700 hover:underline">
        ← Home
      </Link>
      <h1 className="mt-4 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Last updated: 21 March 2026 · Pilot / MVP scope
      </p>
      <article className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          What we collect
        </h2>
        <p>
          We process account details (e.g. email) and the business data you
          enter (leads, notes, templates). Hosting and authentication are
          provided by our infrastructure partners (e.g. Supabase, Vercel) under
          their respective terms.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Why we use it
        </h2>
        <p>
          To operate the service: sign-in, storing your CRM records, and
          showing them back to you. We do not sell your personal data.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Retention & deletion
        </h2>
        <p>
          Data is kept while your account is active. Request deletion by
          contacting support; we will remove or anonymise data as required by
          applicable law and our operational constraints.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Security
        </h2>
        <p>
          We apply reasonable technical measures (e.g. HTTPS, access control).
          No online service is perfectly secure — use strong passwords and
          protect your devices.
        </p>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Contact
        </h2>
        <p>
          Questions:{" "}
          <a href="mailto:support@example.com" className="text-emerald-700">
            support@example.com
          </a>{" "}
          (replace with your production address before launch).
        </p>
        <p className="text-xs text-zinc-500">
          This page is a starter template for pilot users. Have it reviewed by
          qualified counsel before charging customers or scaling beyond a
          closed pilot.
        </p>
      </article>
    </main>
  );
}
