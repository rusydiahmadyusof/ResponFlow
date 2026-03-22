"use server";

import { recordActivity } from "@/lib/activity/record";
import { recordFollowUpCompletedKpi } from "@/lib/kpi/record";
import { leadStages } from "@/lib/leads/validation";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export type FollowUpActionResult =
  | { ok: true }
  | { ok: false; error: string };

const completeSchema = z.object({
  lead_id: z.string().uuid(),
  next_follow_up_at: z
    .string()
    .optional()
    .transform((v) => (!v || v.trim() === "" ? null : v)),
  stage: z.enum(leadStages).optional(),
});

export async function completeFollowUp(
  _prev: FollowUpActionResult | undefined,
  formData: FormData,
): Promise<FollowUpActionResult> {
  const parsed = completeSchema.safeParse({
    lead_id: formData.get("lead_id"),
    next_follow_up_at: formData.get("next_follow_up_at"),
    stage: formData.get("stage") || undefined,
  });
  if (!parsed.success) {
    return { ok: false, error: "Invalid follow-up form." };
  }

  const clearFollowUpRaw = formData.get("clear_follow_up");
  const clear_follow_up =
    clearFollowUpRaw === "1" ||
    clearFollowUpRaw === "on" ||
    clearFollowUpRaw === "true";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { lead_id, next_follow_up_at, stage } = parsed.data;

  const followUpValue = clear_follow_up ? null : next_follow_up_at;

  const { data: prior } = await supabase
    .from("leads")
    .select("follow_up_at")
    .eq("id", lead_id)
    .maybeSingle();

  const priorDueAt = prior?.follow_up_at ?? null;

  const patch: Record<string, unknown> = {
    follow_up_at: followUpValue,
  };
  if (stage) patch.stage = stage;

  const { data, error } = await supabase
    .from("leads")
    .update(patch)
    .eq("id", lead_id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message || "Could not update lead." };
  }
  if (!data) {
    return { ok: false, error: "Lead not found or access denied." };
  }

  await recordActivity(supabase, {
    leadId: lead_id,
    eventType: "follow_up_completed",
    payload: {
      next_follow_up_at: followUpValue,
      stage: stage ?? null,
      cleared: clear_follow_up,
    },
  });

  await recordFollowUpCompletedKpi(supabase, {
    leadId: lead_id,
    priorDueAt: priorDueAt,
    payload: {
      next_follow_up_at: followUpValue,
      stage: stage ?? null,
      cleared: clear_follow_up,
    },
  });

  revalidatePath("/follow-up");
  revalidatePath("/leads");
  revalidatePath(`/leads/${lead_id}`);
  revalidatePath("/dashboard");
  return { ok: true };
}
