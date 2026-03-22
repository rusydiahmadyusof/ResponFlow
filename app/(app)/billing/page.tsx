import { setDigestPreference } from "@/lib/billing/digest-actions";
import { getLeadQuota } from "@/lib/billing/profile";
import type { Plan } from "@/lib/billing/plan";
import type { AppDictionary } from "@/lib/i18n/dictionaries";
import { getServerDictionary } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

function planDisplayName(B: AppDictionary["billing"], plan: Plan) {
  switch (plan) {
    case "free":
      return B.planFree;
    case "pilot":
      return B.planPilot;
    case "pro":
      return B.planPro;
  }
}

export default async function BillingPage() {
  const { dict } = await getServerDictionary();
  const B = dict.billing;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/billing");
  }

  const quota = await getLeadQuota();

  const { data: profilePrefs } = await supabase
    .from("profiles")
    .select("digest_enabled")
    .eq("id", user.id)
    .maybeSingle();
  const digestOn = profilePrefs?.digest_enabled === true;

  const pct =
    quota.limit > 0
      ? Math.min(100, Math.round((quota.used / quota.limit) * 100))
      : 0;

  const upgradeUrl = process.env.NEXT_PUBLIC_BILLING_PILOT_URL?.trim();

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {B.title}
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {B.subtitle}
      </p>

      <dl className="mt-8 space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {B.planLabel}
          </dt>
          <dd className="mt-1 text-lg font-medium text-zinc-900 dark:text-zinc-50">
            {planDisplayName(B, quota.plan)}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {B.usedOfLimit}
          </dt>
          <dd className="mt-1 text-lg tabular-nums text-zinc-900 dark:text-zinc-50">
            {quota.used} / {quota.limit}
          </dd>
        </div>
        <div>
          <dt className="sr-only">{B.progressAria}</dt>
          <dd>
            <div
              className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
              role="progressbar"
              aria-valuenow={quota.used}
              aria-valuemin={0}
              aria-valuemax={quota.limit}
              aria-label={B.progressAria}
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-[width] dark:bg-emerald-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {B.remaining}
          </dt>
          <dd className="mt-1 text-lg tabular-nums text-zinc-900 dark:text-zinc-50">
            {quota.remaining}
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
        {B.limitNote}
      </p>

      <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
        {B.pilotBlurb}
      </p>
      {upgradeUrl ? (
        <a
          href={upgradeUrl}
          className="mt-3 inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {B.contactCta}
        </a>
      ) : null}

      <section className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {B.emailDigestTitle}
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {B.emailDigestBody}
        </p>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
          {B.emailDigestScheduleNote}
        </p>
        <p className="mt-3 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {digestOn ? B.emailDigestStatusOn : B.emailDigestStatusOff}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <form action={setDigestPreference}>
            <input type="hidden" name="enabled" value="true" />
            <button
              type="submit"
              disabled={digestOn}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {B.emailDigestTurnOn}
            </button>
          </form>
          <form action={setDigestPreference}>
            <input type="hidden" name="enabled" value="false" />
            <button
              type="submit"
              disabled={!digestOn}
              className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              {B.emailDigestTurnOff}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
