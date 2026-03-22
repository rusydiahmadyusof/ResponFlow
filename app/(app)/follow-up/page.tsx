import { CompleteFollowUpForm } from "@/app/(app)/follow-up/complete-follow-up-form";
import { listFollowUpLeads } from "@/lib/follow-up/queries";
import type { AppDictionary } from "@/lib/i18n/dictionaries";
import { getServerDictionary } from "@/lib/i18n/server";
import { phoneToWaMeUrl } from "@/lib/whatsapp/wa-me-url";
import Link from "next/link";

function BucketSection({
  title,
  description,
  tone,
  leads,
  bucketLabel,
  F,
  stages,
}: {
  title: string;
  description: string;
  tone: "danger" | "warning" | "neutral";
  leads: Awaited<ReturnType<typeof listFollowUpLeads>>;
  bucketLabel: string;
  F: AppDictionary["followUp"];
  stages: Record<string, string>;
}) {
  const border =
    tone === "danger"
      ? "border-red-200 dark:border-red-900"
      : tone === "warning"
        ? "border-amber-200 dark:border-amber-900"
        : "border-zinc-200 dark:border-zinc-800";

  const countLabel = `${leads.length} ${leads.length === 1 ? F.leadSingular : F.leadPlural}`;

  const formLabels = {
    recordFollowUp: F.recordFollowUp,
    nextFollowUp: F.formNextFollowUp,
    clearFollowUp: F.formClearFollowUp,
    stage: F.formStage,
    save: F.formSave,
    cancel: F.formCancel,
    close: F.formClose,
    updated: F.formUpdated,
    saving: F.formSaving,
    openLead: F.formOpenLead,
  };

  return (
    <section
      className={`rounded-2xl border bg-white p-4 shadow-sm dark:bg-zinc-900 ${border}`}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          {countLabel}
        </span>
      </div>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      <ul className="mt-4 flex flex-col gap-4">
        {leads.length === 0 ? (
          <li className="rounded-lg border border-dashed border-zinc-200 px-3 py-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
            {F.emptyBucket}
          </li>
        ) : (
          leads.map((lead) => {
            const waUrl = phoneToWaMeUrl(lead.phone);
            return (
            <li
              key={lead.id}
              className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <Link
                    href={`/leads/${lead.id}`}
                    className="text-base font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {lead.name}
                  </Link>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span>
                      {lead.phone}
                      {waUrl ? (
                        <>
                          {" "}
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                          >
                            {F.openWhatsApp}
                          </a>
                        </>
                      ) : null}
                    </span>
                    {" · "}
                    {stages[lead.stage] ?? lead.stage.replace(/_/g, " ")}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {F.followUpLabel}:{" "}
                  {lead.follow_up_at
                    ? new Date(lead.follow_up_at).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })
                    : "—"}
                </p>
              </div>
              <CompleteFollowUpForm
                leadId={lead.id}
                defaultFollowUpAt={lead.follow_up_at}
                defaultStage={lead.stage}
                bucketLabel={bucketLabel}
                labels={formLabels}
                stageLabels={stages}
              />
            </li>
            );
          })
        )}
      </ul>
    </section>
  );
}

export default async function FollowUpPage() {
  const { dict } = await getServerDictionary();
  const F = dict.followUp;
  const stages = dict.stages;

  const [overdue, today, upcoming] = await Promise.all([
    listFollowUpLeads("overdue"),
    listFollowUpLeads("today"),
    listFollowUpLeads("upcoming"),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {F.title}
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {F.subtitle}
      </p>
      <div className="mt-8 flex flex-col gap-8">
        <BucketSection
          title={F.bucketOverdue}
          description={F.overdueDesc}
          tone="danger"
          leads={overdue}
          bucketLabel={F.bucketLabelOverdue}
          F={F}
          stages={stages}
        />
        <BucketSection
          title={F.bucketToday}
          description={F.todayDesc}
          tone="warning"
          leads={today}
          bucketLabel={F.bucketLabelToday}
          F={F}
          stages={stages}
        />
        <BucketSection
          title={F.bucketUpcoming}
          description={F.upcomingDesc}
          tone="neutral"
          leads={upcoming}
          bucketLabel={F.bucketLabelUpcoming}
          F={F}
          stages={stages}
        />
      </div>
    </div>
  );
}
