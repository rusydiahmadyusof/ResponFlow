"use client";

import type { MessageTemplate } from "@/lib/templates/queries";
import Link from "next/link";
import { useState } from "react";

export function TemplateCopyBar({ templates }: { templates: MessageTemplate[] }) {
  const [status, setStatus] = useState<string | null>(null);

  async function copyBody(body: string, label: string) {
    try {
      await navigator.clipboard.writeText(body);
      setStatus(`Copied “${label}”`);
      setTimeout(() => setStatus(null), 2500);
    } catch {
      setStatus("Copy failed — select text manually.");
    }
  }

  if (templates.length === 0) {
    return (
      <div className="mb-6 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
        No message templates yet. Add some under{" "}
        <Link href="/templates" className="font-medium text-emerald-700 underline">
          Templates
        </Link>{" "}
        to copy BM/EN snippets here.
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-lg border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
        Quick copy (WhatsApp)
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {templates.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => copyBody(t.body, t.title)}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            <span className="uppercase text-zinc-500">{t.lang}</span>
            {t.title}
          </button>
        ))}
      </div>
      {status ? (
        <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-300" role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}
