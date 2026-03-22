import { LeadNotesActivitySection } from "@/app/(app)/leads/[id]/lead-notes-activity";
import { LeadDetailForm } from "@/app/(app)/leads/[id]/lead-detail-form";
import { listActivityForLead } from "@/lib/activity/queries";
import { getLead } from "@/lib/leads/queries";
import { getServerDictionary } from "@/lib/i18n/server";
import { listNotesForLead } from "@/lib/notes/queries";
import { listTemplates } from "@/lib/templates/queries";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TemplateCopyBar } from "./template-copy-bar";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) notFound();

  const { dict } = await getServerDictionary();
  const L = dict.leads;

  const [notes, activity, templates] = await Promise.all([
    listNotesForLead(id),
    listActivityForLead(id),
    listTemplates(),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/leads"
        className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
      >
        {L.backToList}
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          {lead.name}
        </h1>
        {lead.is_demo ? (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold uppercase text-amber-900 dark:bg-amber-900/40 dark:text-amber-100">
            {L.demoBadge}
          </span>
        ) : null}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{L.detailHelp}</p>
      <div className="mt-8">
        <TemplateCopyBar templates={templates} />
        <LeadDetailForm lead={lead} openWhatsAppLabel={L.openWhatsApp} />
      </div>
      <LeadNotesActivitySection
        leadId={lead.id}
        notes={notes}
        activity={activity}
      />
    </div>
  );
}
