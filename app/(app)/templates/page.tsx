import { deleteTemplate } from "@/lib/templates/actions";
import { listTemplates } from "@/lib/templates/queries";
import Link from "next/link";
import { DeleteTemplateButton } from "./delete-template-button";

export default async function TemplatesPage() {
  const templates = await listTemplates();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Message templates
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Bahasa Melayu and English snippets — copy from a lead when
            replying on WhatsApp.
          </p>
        </div>
        <Link
          href="/templates/new"
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
        >
          New template
        </Link>
      </div>
      <ul className="mt-8 flex flex-col gap-3">
        {templates.length === 0 ? (
          <li className="rounded-xl border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-600 dark:border-zinc-700">
            No templates yet. Create your first greeting or follow-up script.
          </li>
        ) : (
          templates.map((t) => (
            <li
              key={t.id}
              className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-start sm:justify-between dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold uppercase text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {t.lang}
                  </span>
                  <Link
                    href={`/templates/${t.id}`}
                    className="text-base font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {t.title}
                  </Link>
                </div>
                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">
                  {t.body}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  href={`/templates/${t.id}`}
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-600"
                >
                  Edit
                </Link>
                <DeleteTemplateButton id={t.id} deleteAction={deleteTemplate} />
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
