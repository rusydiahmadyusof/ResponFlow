"use server";

import { assertCanAddLeads } from "@/lib/billing/profile";
import { recordActivity } from "@/lib/activity/record";
import {
  leadCreateSchema,
  leadStages,
  leadUpdateSchema,
  type LeadStage,
} from "@/lib/leads/validation";
import { createClient } from "@/lib/supabase/server";
import { requireActiveWorkspaceId } from "@/lib/workspace/context";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

function mapZodError(err: z.ZodError): ActionResult {
  const fieldErrors: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".") || "_form";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return {
    ok: false,
    error: "Please fix the highlighted fields.",
    fieldErrors,
  };
}

export async function createLead(
  _prev: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = leadCreateSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    source: formData.get("source"),
    stage: formData.get("stage"),
    follow_up_at: formData.get("follow_up_at"),
    value_estimate: formData.get("value_estimate"),
  });
  if (!parsed.success) return mapZodError(parsed.error);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const quotaCheck = await assertCanAddLeads(1);
  if (!quotaCheck.ok) {
    return { ok: false, error: quotaCheck.message };
  }

  let workspaceId: string;
  try {
    workspaceId = await requireActiveWorkspaceId();
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "No active workspace.",
    };
  }

  const row = {
    owner_id: user.id,
    workspace_id: workspaceId,
    name: parsed.data.name,
    phone: parsed.data.phone,
    source: parsed.data.source,
    stage: parsed.data.stage,
    follow_up_at: parsed.data.follow_up_at,
    value_estimate: parsed.data.value_estimate,
  };

  const { data: created, error } = await supabase
    .from("leads")
    .insert(row)
    .select("id")
    .single();

  if (error) {
    return {
      ok: false,
      error: error.message || "Could not create lead.",
    };
  }

  if (created?.id) {
    await recordActivity(supabase, {
      leadId: created.id,
      eventType: "lead_created",
      payload: { name: row.name, stage: row.stage },
    });
  }

  revalidatePath("/leads");
  revalidatePath("/dashboard");
  revalidatePath("/follow-up");
  return { ok: true };
}

export async function updateLead(
  _prev: ActionResult | undefined,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = leadUpdateSchema.safeParse({
    id: formData.get("id"),
    name: formData.get("name"),
    phone: formData.get("phone"),
    source: formData.get("source"),
    stage: formData.get("stage"),
    follow_up_at: formData.get("follow_up_at"),
    value_estimate: formData.get("value_estimate"),
  });
  if (!parsed.success) return mapZodError(parsed.error);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { id, ...rest } = parsed.data;
  const { error, data } = await supabase
    .from("leads")
    .update({
      name: rest.name,
      phone: rest.phone,
      source: rest.source,
      stage: rest.stage,
      follow_up_at: rest.follow_up_at,
      value_estimate: rest.value_estimate,
    })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message || "Could not update lead." };
  }
  if (!data) {
    return { ok: false, error: "Lead not found or access denied." };
  }

  await recordActivity(supabase, {
    leadId: id,
    eventType: "lead_updated",
    payload: {
      stage: rest.stage,
      follow_up_at: rest.follow_up_at,
      name: rest.name,
    },
  });

  revalidatePath("/leads");
  revalidatePath(`/leads/${id}`);
  revalidatePath("/dashboard");
  revalidatePath("/follow-up");
  return { ok: true };
}

export async function deleteLead(id: string): Promise<ActionResult> {
  const uuid = z.string().uuid().safeParse(id);
  if (!uuid.success) return { ok: false, error: "Invalid lead id." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  await recordActivity(supabase, {
    leadId: uuid.data,
    eventType: "lead_deleted",
    payload: { id: uuid.data },
  });

  const { error, data } = await supabase
    .from("leads")
    .delete()
    .eq("id", uuid.data)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message || "Could not delete lead." };
  }
  if (!data) {
    return { ok: false, error: "Lead not found or access denied." };
  }

  revalidatePath("/leads");
  revalidatePath("/dashboard");
  revalidatePath("/follow-up");
  return { ok: true };
}
