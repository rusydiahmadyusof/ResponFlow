"use client";

import { deleteLead, updateLead, type ActionResult } from "@/app/(app)/leads/actions";
import type { Lead } from "@/lib/leads/queries";
import { leadStages } from "@/lib/leads/validation";
import { phoneToWaMeUrl } from "@/lib/whatsapp/wa-me-url";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";

const initial: ActionResult | undefined = undefined;

function formatDatetimeLocal(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function LeadDetailForm({
  lead,
  openWhatsAppLabel,
}: {
  lead: Lead;
  openWhatsAppLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateLead, initial);
  const [delErr, setDelErr] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, startDelete] = useTransition();

  useEffect(() => {
    if (state?.ok) {
      router.refresh();
    }
  }, [state, router]);

  function stageLabel(s: string) {
    return s.replace("_", " ");
  }

  const waUrl = phoneToWaMeUrl(lead.phone);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <form action={formAction} className="flex flex-col gap-4">
        <input type="hidden" name="id" value={lead.id} />
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Name <span className="text-red-600">*</span>
          </span>
          <input
            name="name"
            required
            defaultValue={lead.name}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
          {state && !state.ok && state.fieldErrors?.name ? (
            <span className="text-xs text-red-600">{state.fieldErrors.name}</span>
          ) : null}
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Phone <span className="text-red-600">*</span>
          </span>
          <input
            name="phone"
            required
            defaultValue={lead.phone}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
          {state && !state.ok && state.fieldErrors?.phone ? (
            <span className="text-xs text-red-600">{state.fieldErrors.phone}</span>
          ) : null}
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              {openWhatsAppLabel}
            </a>
          ) : null}
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Source
          </span>
          <input
            name="source"
            defaultValue={lead.source ?? ""}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Stage
          </span>
          <select
            name="stage"
            defaultValue={lead.stage}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          >
            {leadStages.map((s) => (
              <option key={s} value={s}>
                {stageLabel(s)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Follow-up date & time
          </span>
          <input
            name="follow_up_at"
            type="datetime-local"
            defaultValue={formatDatetimeLocal(lead.follow_up_at)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Value estimate (MYR)
          </span>
          <input
            name="value_estimate"
            type="number"
            step="0.01"
            min="0"
            defaultValue={lead.value_estimate ?? ""}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-emerald-500 focus:border-emerald-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        {state && !state.ok ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {state.error}
          </p>
        ) : null}
        {state?.ok ? (
          <p className="text-sm text-emerald-700 dark:text-emerald-300" role="status">
            Saved.
          </p>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link
            href="/leads"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Back to list
          </Link>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>

      <div className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        {!confirmOpen ? (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="text-sm font-medium text-red-600 hover:underline dark:text-red-400"
          >
            Delete lead…
          </button>
        ) : (
          <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
            <p className="text-sm text-red-900 dark:text-red-100">
              Delete this lead permanently? This cannot be undone.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-600"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  setDelErr(null);
                  startDelete(async () => {
                    const res = await deleteLead(lead.id);
                    if (!res.ok) {
                      setDelErr(res.error);
                      return;
                    }
                    router.push("/leads");
                    router.refresh();
                  });
                }}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
            {delErr ? (
              <p className="text-sm text-red-700 dark:text-red-300">{delErr}</p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
