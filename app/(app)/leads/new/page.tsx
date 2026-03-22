import Link from "next/link";
import { NewLeadForm } from "./new-lead-form";

export default function NewLeadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/leads"
            className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            ← Back to leads
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            New lead
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Capture name, phone, and pipeline stage. You can edit anytime.
          </p>
        </div>
      </div>
      <NewLeadForm />
    </div>
  );
}
