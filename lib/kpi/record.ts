import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Records a follow-up completion KPI row. `priorDueAt` is the lead's
 * follow_up_at before the user saved (used to compute on-time vs late).
 */
export async function recordFollowUpCompletedKpi(
  client: SupabaseClient,
  input: {
    leadId: string;
    priorDueAt: string | null;
    payload?: Record<string, unknown> | null;
  },
) {
  const {
    data: { user },
  } = await client.auth.getUser();
  if (!user) return;

  const { data: lead } = await client
    .from("leads")
    .select("workspace_id")
    .eq("id", input.leadId)
    .maybeSingle();
  const workspaceId = lead?.workspace_id ?? null;

  const completedAt = new Date();
  const due = input.priorDueAt ? new Date(input.priorDueAt) : null;
  const onTime =
    due && !Number.isNaN(due.getTime())
      ? completedAt.getTime() <= due.getTime()
      : null;

  await client.from("kpi_events").insert({
    owner_id: user.id,
    lead_id: input.leadId,
    workspace_id: workspaceId,
    event_type: "follow_up_completed",
    due_at: input.priorDueAt,
    completed_at: completedAt.toISOString(),
    on_time: onTime,
    payload: input.payload ?? null,
  });
}
