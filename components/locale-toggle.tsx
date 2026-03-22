"use client";

import { setLocale } from "@/app/(app)/actions/locale";
import type { AppDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function LocaleToggle({
  locale,
  labels,
}: {
  locale: Locale;
  labels: AppDictionary["locale"];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();

  function pick(next: Locale) {
    if (next === locale) return;
    start(async () => {
      await setLocale(next);
      router.refresh();
    });
  }

  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-zinc-200 p-0.5 text-xs dark:border-zinc-600"
      role="group"
      aria-label={labels.label}
    >
      <button
        type="button"
        disabled={pending}
        onClick={() => pick("en")}
        className={`rounded-md px-2 py-1 font-medium transition-colors ${
          locale === "en"
            ? "bg-emerald-600 text-white"
            : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
        }`}
      >
        {labels.en}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => pick("bm")}
        className={`rounded-md px-2 py-1 font-medium transition-colors ${
          locale === "bm"
            ? "bg-emerald-600 text-white"
            : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
        }`}
      >
        {labels.bm}
      </button>
    </div>
  );
}
