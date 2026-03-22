"use client";

import {
  completeFollowUp,
  type FollowUpActionResult,
} from "@/app/(app)/follow-up/actions";
import { leadStages } from "@/lib/leads/validation";
import Link from "next/link";
import { useActionState, useState } from "react";

const initial: FollowUpActionResult | undefined = undefined;

function formatDatetimeLocal(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export type FollowUpFormLabels = {
  recordFollowUp: string;
  nextFollowUp: string;
  clearFollowUp: string;
  stage: string;
  save: string;
  cancel: string;
  close: string;
  updated: string;
  saving: string;
  openLead: string;
};

export function CompleteFollowUpForm({
  leadId,
  defaultFollowUpAt,
  defaultStage,
  bucketLabel,
  labels,
  stageLabels,
}: {
  leadId: string;
  defaultFollowUpAt: string | null;
  defaultStage: string;
  bucketLabel: string;
  labels: FollowUpFormLabels;
  stageLabels: Record<string, string>;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(completeFollowUp, initial);

  return (
    <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-700">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          {labels.recordFollowUp}
        </button>
      ) : (
        <form action={formAction} className="flex flex-col gap-3">
          <input type="hidden" name="lead_id" value={leadId} />
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            {bucketLabel}
          </p>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              {labels.nextFollowUp}
            </span>
            <input
              name="next_follow_up_at"
              type="datetime-local"
              defaultValue={formatDatetimeLocal(defaultFollowUpAt)}
              className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <input type="checkbox" name="clear_follow_up" value="1" />
            {labels.clearFollowUp}
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              {labels.stage}
            </span>
            <select
              name="stage"
              defaultValue={defaultStage}
              className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            >
              {leadStages.map((s) => (
                <option key={s} value={s}>
                  {stageLabels[s] ?? s.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </label>
          {state && !state.ok ? (
            <p className="text-xs text-red-600" role="alert">
              {state.error}
            </p>
          ) : null}
          {state?.ok ? (
            <p className="text-xs text-emerald-700 dark:text-emerald-300" role="status">
              {labels.updated}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {pending ? labels.saving : labels.save}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs dark:border-zinc-600"
            >
              {state?.ok ? labels.close : labels.cancel}
            </button>
            <Link
              href={`/leads/${leadId}`}
              className="inline-flex items-center rounded-md border border-zinc-300 px-3 py-1.5 text-xs dark:border-zinc-600"
            >
              {labels.openLead}
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
