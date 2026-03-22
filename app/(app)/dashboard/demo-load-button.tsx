"use client";

import { seedDemoLeads, type DemoSeedResult } from "@/app/(app)/dashboard/demo-actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DemoLoadButton({
  labels,
}: {
  labels: { button: string; success: string; error: string };
}) {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function run() {
    setMsg(null);
    setErr(null);
    setPending(true);
    try {
      const r: DemoSeedResult = await seedDemoLeads();
      if (!r.ok) {
        setErr(r.error);
        return;
      }
      setMsg(`${labels.success} (${r.count})`);
      router.refresh();
    } catch {
      setErr(labels.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        disabled={pending}
        onClick={run}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600"
      >
        {pending ? "…" : labels.button}
      </button>
      {msg ? (
        <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-300" role="status">
          {msg}
        </p>
      ) : null}
      {err ? (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {err}
        </p>
      ) : null}
    </div>
  );
}
