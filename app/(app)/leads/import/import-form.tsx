"use client";

import {
  importLeadsFromCsv,
  type ImportLeadsResult,
} from "@/app/(app)/leads/import/actions";
import { useActionState } from "react";

const initial: ImportLeadsResult | undefined = undefined;

export function LeadImportForm({
  labels,
}: {
  labels: {
    pickFile: string;
    submit: string;
    uploading: string;
    resultOk: string;
    resultErrors: string;
  };
}) {
  const [state, formAction, pending] = useActionState(
    importLeadsFromCsv,
    initial,
  );

  return (
    <form action={formAction} className="flex max-w-lg flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          {labels.pickFile}
        </span>
        <input
          name="file"
          type="file"
          accept=".csv,text/csv"
          required
          className="text-sm text-zinc-700 file:mr-3 file:rounded-lg file:border file:border-zinc-300 file:bg-white file:px-3 file:py-1.5 dark:text-zinc-300 dark:file:border-zinc-600 dark:file:bg-zinc-900"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="w-fit rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {pending ? labels.uploading : labels.submit}
      </button>
      {state?.ok === false ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100">
          <p className="font-medium">{labels.resultErrors}</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {state.errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {state?.ok ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100">
          <p role="status">
            {labels.resultOk} ({state.inserted})
          </p>
          {state.skippedLines.length > 0 ? (
            <div className="mt-2">
              <p className="font-medium">{labels.resultErrors}</p>
              <ul className="mt-1 list-inside list-disc space-y-1 text-red-800 dark:text-red-200">
                {state.skippedLines.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
