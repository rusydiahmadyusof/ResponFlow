"use client";

import type { TemplateActionResult } from "@/lib/templates/actions";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function DeleteTemplateButton({
  id,
  deleteAction,
}: {
  id: string;
  deleteAction: (id: string) => Promise<TemplateActionResult>;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 dark:border-red-900 dark:text-red-300"
        >
          Delete
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setErr(null);
              start(async () => {
                const r = await deleteAction(id);
                if (!r.ok) setErr(r.error);
                else {
                  setOpen(false);
                  router.refresh();
                }
              });
            }}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white disabled:opacity-50"
          >
            {pending ? "…" : "Confirm"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-sm text-zinc-600"
          >
            Cancel
          </button>
        </div>
      )}
      {err ? <span className="text-xs text-red-600">{err}</span> : null}
    </>
  );
}
