"use client";

import type { AppDictionary } from "@/lib/i18n/dictionaries";
import Link from "next/link";
import { useActionState } from "react";
import { acceptWorkspaceInviteAction } from "../actions";

export function JoinInviteForm({
  token,
  dict,
}: {
  token: string;
  dict: AppDictionary["team"];
}) {
  const [state, formAction, pending] = useActionState(
    acceptWorkspaceInviteAction,
    undefined,
  );

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {dict.joinTitle}
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {dict.joinIntro}
      </p>

      {!token ? (
        <p className="mt-6 text-sm text-amber-700 dark:text-amber-400">
          {dict.joinMissingToken}
        </p>
      ) : (
        <form action={formAction} className="mt-6 space-y-4">
          <input type="hidden" name="token" value={token} />
          {state?.ok === false ? (
            <p className="text-sm text-red-600 dark:text-red-400">
              {state.error}
            </p>
          ) : null}
          {state?.ok && state.message ? (
            <p className="text-sm text-emerald-700 dark:text-emerald-400">
              {state.message}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {pending ? "…" : dict.joinSubmit}
          </button>
        </form>
      )}

      <Link
        href="/team"
        className="mt-8 inline-block text-sm text-emerald-700 hover:underline dark:text-emerald-400"
      >
        {dict.joinBack}
      </Link>
    </div>
  );
}
