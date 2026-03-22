import type { SupabaseClient } from "@supabase/supabase-js";

export async function recordActivity(
  client: SupabaseClient,
  input: {
    leadId?: string | null;
    eventType: string;
    payload?: Record<string, unknown> | null;
  },
) {
  const {
    data: { user },
  } = await client.auth.getUser();
  if (!user) return;

  let workspaceId: string | null = null;
  if (input.leadId) {
    const { data: lead } = await client
      .from("leads")
      .select("workspace_id")
      .eq("id", input.leadId)
      .maybeSingle();
    workspaceId = lead?.workspace_id ?? null;
  }

  await client.from("activity_logs").insert({
    owner_id: user.id,
    lead_id: input.leadId ?? null,
    workspace_id: workspaceId,
    event_type: input.eventType,
    payload: input.payload ?? null,
  });
}
