import { EditTemplateForm } from "@/app/(app)/templates/template-form";
import { getTemplate } from "@/lib/templates/queries";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const template = await getTemplate(id);
  if (!template) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/templates"
        className="text-sm font-medium text-emerald-700 hover:underline"
      >
        ← Templates
      </Link>
      <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Edit template
      </h1>
      <div className="mt-8">
        <EditTemplateForm template={template} />
      </div>
    </div>
  );
}
