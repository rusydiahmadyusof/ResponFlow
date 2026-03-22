import { DemoLoadButton } from "@/app/(app)/dashboard/demo-load-button";
import { getDashboardStats } from "@/lib/dashboard/stats";
import { getFollowUpOnTimeRate } from "@/lib/kpi/queries";
import { getServerDictionary } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { dict } = await getServerDictionary();
  const D = dict.dashboard;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const stats = await getDashboardStats();
  const kpi = await getFollowUpOnTimeRate();

  const cards = [
    {
      label: D.overdueCard,
      value: stats.overdue,
      href: "/follow-up",
      hint: D.overdueHint,
    },
    {
      label: D.todayCard,
      value: stats.dueToday,
      href: "/follow-up",
      hint: D.todayHint,
    },
    {
      label: D.wonCard,
      value: stats.won,
      href: "/leads?stage=won",
      hint: D.wonHint,
    },
    {
      label: D.lostCard,
      value: stats.lost,
      href: "/leads?stage=lost",
      hint: D.lostHint,
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {D.title}
      </h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {D.signedInAs}{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {user.email}
        </span>
      </p>
      <p className="mt-2 text-xs text-zinc-500">{D.countsNote}</p>

      <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 dark:border-amber-900/50 dark:bg-amber-950/20">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {D.demoTitle}
        </h2>
        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
          {D.demoBody}
        </p>
        <DemoLoadButton
          labels={{
            button: D.demoButton,
            success: D.demoSuccess,
            error: D.demoError,
          }}
        />
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {D.kpiTitle}
        </h2>
        <p className="mt-1 text-xs text-zinc-500">{D.kpiSubtitle}</p>
        {kpi.total === 0 ? (
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            {D.kpiEmpty}{" "}
            <Link href="/follow-up" className="font-medium text-emerald-700">
              {D.kpiQueueLink}
            </Link>{" "}
            {D.kpiEmptyHint}
          </p>
        ) : (
          <p className="mt-3 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
            {kpi.rate !== null ? `${Math.round(kpi.rate * 100)}%` : "—"}{" "}
            <span className="text-sm font-normal text-zinc-500">
              {D.kpiRateSuffix} ({kpi.onTime} / {kpi.total})
            </span>
          </p>
        )}
        <a
          href="/api/kpi-events/export"
          className="mt-4 inline-flex text-sm font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
        >
          {D.kpiDownload}
        </a>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800"
          >
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {c.label}
            </p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
              {c.value}
            </p>
            <p className="mt-2 text-xs text-zinc-500">{c.hint}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
