import { listLeads } from "@/lib/leads/queries";
import { leadStages, type LeadStage } from "@/lib/leads/validation";
import { getServerDictionary } from "@/lib/i18n/server";
import Link from "next/link";

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string; q?: string }>;
}) {
  const { dict } = await getServerDictionary();
  const L = dict.leads;
  const stages = dict.stages;

  const sp = await searchParams;
  const rawStage = sp.stage ?? "all";
  const stageFilter: LeadStage | "all" = leadStages.includes(rawStage as LeadStage)
    ? (rawStage as LeadStage)
    : "all";
  const q = sp.q ?? "";

  const leads = await listLeads({ stage: stageFilter, q });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {L.title}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{L.subtitle}</p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <Link
            href="/leads/new"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            {L.newLead}
          </Link>
          <div className="flex flex-wrap gap-2 text-sm">
            <a
              href="/api/leads/import/template"
              className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
            >
              {L.downloadTemplate}
            </a>
            <span className="text-zinc-300 dark:text-zinc-600">·</span>
            <Link
              href="/leads/import"
              className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
            >
              {L.importCsv}
            </Link>
            <span className="text-zinc-300 dark:text-zinc-600">·</span>
            <a
              href="/api/leads/export"
              className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
            >
              {L.exportCsv}
            </a>
          </div>
        </div>
      </div>

      <form
        method="get"
        className="mt-6 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:flex-wrap sm:items-end"
      >
        <label className="flex min-w-[10rem] flex-1 flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {L.stage}
          </span>
          <select
            name="stage"
            defaultValue={stageFilter}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          >
            <option value="all">{L.allStages}</option>
            {leadStages.map((s) => (
              <option key={s} value={s}>
                {stages[s] ?? s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-[12rem] flex-[2] flex-col gap-1 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {L.search}
          </span>
          <input
            name="q"
            type="search"
            placeholder={L.searchPlaceholder}
            defaultValue={q}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            {L.apply}
          </button>
          <Link
            href="/leads"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {L.reset}
          </Link>
        </div>
      </form>

      <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="min-w-full divide-y divide-zinc-200 text-left text-sm dark:divide-zinc-800">
          <thead className="bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3">{L.colName}</th>
              <th className="px-4 py-3">{L.colPhone}</th>
              <th className="px-4 py-3">{L.colStage}</th>
              <th className="px-4 py-3">{L.colFollowUp}</th>
              <th className="px-4 py-3">{L.colUpdated}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {leads.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-zinc-600 dark:text-zinc-400"
                >
                  <p className="font-medium text-zinc-800 dark:text-zinc-200">
                    {L.emptyFiltered}
                  </p>
                  <p className="mt-1 text-sm">
                    {L.emptyFilteredHint}{" "}
                    <Link
                      href="/leads/new"
                      className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
                    >
                      {L.createFirst}
                    </Link>
                    .
                  </p>
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                >
                  <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="text-emerald-700 hover:underline dark:text-emerald-400"
                      >
                        {lead.name}
                      </Link>
                      {lead.is_demo ? (
                        <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold uppercase text-amber-900 dark:bg-amber-900/40 dark:text-amber-100">
                          {L.demoBadge}
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">
                    {lead.phone}
                  </td>
                  <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">
                    {stages[lead.stage] ?? lead.stage.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {lead.follow_up_at
                      ? new Date(lead.follow_up_at).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {new Date(lead.updated_at).toLocaleDateString(undefined, {
                      dateStyle: "medium",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
