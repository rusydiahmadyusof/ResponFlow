import Link from "next/link";
import { NewTemplateForm } from "../template-form";

export default function NewTemplatePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        href="/templates"
        className="text-sm font-medium text-emerald-700 hover:underline"
      >
        ← Templates
      </Link>
      <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        New template
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Short reusable messages for WhatsApp — label the language (BM / EN).
      </p>
      <div className="mt-8">
        <NewTemplateForm />
      </div>
    </div>
  );
}
