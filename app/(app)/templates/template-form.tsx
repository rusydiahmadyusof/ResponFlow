"use client";

import {
  createTemplate,
  updateTemplate,
  type TemplateActionResult,
} from "@/lib/templates/actions";
import type { MessageTemplate } from "@/lib/templates/queries";
import { templateLangs } from "@/lib/templates/validation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

const initial: TemplateActionResult | undefined = undefined;

function TemplateFields({
  template,
}: {
  template?: Pick<MessageTemplate, "title" | "body" | "lang">;
}) {
  return (
    <>
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Title</span>
        <input
          name="title"
          required
          defaultValue={template?.title}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Language</span>
        <select
          name="lang"
          defaultValue={template?.lang ?? "en"}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
        >
          {templateLangs.map((l) => (
            <option key={l} value={l}>
              {l.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Message</span>
        <textarea
          name="body"
          required
          rows={6}
          defaultValue={template?.body}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-950"
        />
      </label>
    </>
  );
}

function TemplateErrors({ state }: { state: TemplateActionResult | undefined }) {
  if (!state || state.ok) return null;
  return (
    <>
      <p className="text-sm text-red-600" role="alert">
        {state.error}
      </p>
      {state.fieldErrors
        ? Object.entries(state.fieldErrors).map(([k, v]) => (
            <p key={k} className="text-xs text-red-600">
              {k}: {v}
            </p>
          ))
        : null}
    </>
  );
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export function NewTemplateForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(createTemplate, initial);

  useEffect(() => {
    if (state?.ok) {
      router.push("/templates");
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="flex max-w-lg flex-col gap-4">
      <TemplateFields />
      <TemplateErrors state={state} />
      <div className="flex gap-2">
        <Submit pending={pending} label="Create" />
        <Link
          href="/templates"
          className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

export function EditTemplateForm({ template }: { template: MessageTemplate }) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateTemplate, initial);

  useEffect(() => {
    if (state?.ok) {
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="flex max-w-lg flex-col gap-4">
      <input type="hidden" name="id" value={template.id} />
      <TemplateFields template={template} />
      <TemplateErrors state={state} />
      <div className="flex gap-2">
        <Submit pending={pending} label="Save" />
        <Link
          href="/templates"
          className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
        >
          Back
        </Link>
      </div>
    </form>
  );
}
