"use client";

import type { AppDictionary } from "@/lib/i18n/dictionaries";
import { useState } from "react";
import { createWorkspaceInviteAction } from "./actions";

export function InvitePanel({ dict }: { dict: AppDictionary["team"] }) {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function generate() {
    setError(null);
    setPending(true);
    try {
      const r = await createWorkspaceInviteAction();
      if (r.ok && "token" in r && r.token) {
        setToken(r.token);
      } else if (!r.ok) {
        setError(r.error);
      }
    } finally {
      setPending(false);
    }
  }

  const path = token ? `/team/join?token=${token}` : "";
  const absolute =
    typeof window !== "undefined" && token
      ? `${window.location.origin}${path}`
      : "";

  return (
    <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {dict.sectionInvite}
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {dict.inviteIntro}
      </p>
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
        {dict.inviteNote}
      </p>
      <button
        type="button"
        disabled={pending}
        onClick={() => void generate()}
        className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "…" : dict.inviteGenerate}
      </button>
      {error ? (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}
      {token ? (
        <div className="mt-4">
          <label className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {dict.inviteLinkLabel}
          </label>
          <input
            readOnly
            value={absolute}
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
          <p className="mt-1 text-xs text-zinc-500">{dict.copyHint}</p>
        </div>
      ) : null}
    </section>
  );
}
