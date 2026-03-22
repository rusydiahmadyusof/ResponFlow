import { LeadImportForm } from "@/app/(app)/leads/import/import-form";
import { getServerDictionary } from "@/lib/i18n/server";
import Link from "next/link";

export default async function LeadImportPage() {
  const { dict } = await getServerDictionary();
  const L = dict.importPage;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/leads"
        className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
      >
        {L.back}
      </Link>
      <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {L.title}
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{L.intro}</p>
      <div className="mt-8">
        <LeadImportForm
          labels={{
            pickFile: L.pickFile,
            submit: L.submit,
            uploading: L.uploading,
            resultOk: L.resultOk,
            resultErrors: L.resultErrors,
          }}
        />
      </div>
    </div>
  );
}
