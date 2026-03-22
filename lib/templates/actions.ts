"use server";

import { templateUpsertSchema } from "@/lib/templates/validation";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export type TemplateActionResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

function mapZod(err: z.ZodError): TemplateActionResult {
  const fieldErrors: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = issue.path.join(".") || "_form";
    if (!fieldErrors[k]) fieldErrors[k] = issue.message;
  }
  return { ok: false, error: "Check the fields below.", fieldErrors };
}

export async function createTemplate(
  _prev: TemplateActionResult | undefined,
  formData: FormData,
): Promise<TemplateActionResult> {
  const parsed = templateUpsertSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
    lang: formData.get("lang"),
  });
  if (!parsed.success) return mapZod(parsed.error);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { error } = await supabase.from("message_templates").insert({
    owner_id: user.id,
    ...parsed.data,
  });
  if (error) {
    return { ok: false, error: error.message || "Could not save template." };
  }
  revalidatePath("/templates");
  return { ok: true };
}

export async function updateTemplate(
  _prev: TemplateActionResult | undefined,
  formData: FormData,
): Promise<TemplateActionResult> {
  const idRaw = formData.get("id");
  const parsed = templateUpsertSchema
    .extend({ id: z.string().uuid() })
    .safeParse({
      id: idRaw,
      title: formData.get("title"),
      body: formData.get("body"),
      lang: formData.get("lang"),
    });
  if (!parsed.success) return mapZod(parsed.error);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { id, ...rest } = parsed.data;
  const { data, error } = await supabase
    .from("message_templates")
    .update(rest)
    .eq("id", id)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message || "Could not update template." };
  }
  if (!data) return { ok: false, error: "Template not found." };
  revalidatePath("/templates");
  revalidatePath(`/templates/${id}`);
  return { ok: true };
}

export async function deleteTemplate(id: string): Promise<TemplateActionResult> {
  const uuid = z.string().uuid().safeParse(id);
  if (!uuid.success) return { ok: false, error: "Invalid id." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { data, error } = await supabase
    .from("message_templates")
    .delete()
    .eq("id", uuid.data)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message || "Could not delete." };
  }
  if (!data) return { ok: false, error: "Template not found." };
  revalidatePath("/templates");
  return { ok: true };
}
