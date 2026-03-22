"use client";

import { createNote, type NoteActionResult } from "@/lib/notes/actions";
import { useActionState, useEffect, useRef } from "react";

const initial: NoteActionResult | undefined = undefined;

export function NoteForm({ leadId }: { leadId: string }) {
  const [state, formAction, pending] = useActionState(createNote, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-2">
      <input type="hidden" name="lead_id" value={leadId} />
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Add note
      </label>
      <textarea
        name="body"
        required
        rows={3}
        placeholder="What happened on the last touchpoint?"
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
      />
      {state && !state.ok ? (
        <p className="text-xs text-red-600" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="text-xs text-emerald-700 dark:text-emerald-300" role="status">
          Note saved.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
      >
        {pending ? "Saving…" : "Add note"}
      </button>
    </form>
  );
}
