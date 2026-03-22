import type { SupabaseClient } from "@supabase/supabase-js";
import { getFollowUpDayBoundsUtc } from "@/lib/follow-up/buckets";

const openStages = ["new", "contacted", "follow_up"] as const;

/**
 * Overdue / due-today follow-up counts for a workspace (same boundaries as dashboard).
 */
export async function getWorkspaceFollowUpDigestCounts(
  client: SupabaseClient,
  workspaceId: string,
): Promise<{ overdue: number; dueToday: number }> {
  const { startTodayUtc, startTomorrowUtc } = getFollowUpDayBoundsUtc();
  const t0 = startTodayUtc.toISOString();
  const t1 = startTomorrowUtc.toISOString();

  const overdueQ = client
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", workspaceId)
    .in("stage", [...openStages])
    .not("follow_up_at", "is", null)
    .lt("follow_up_at", t0);

  const todayQ = client
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", workspaceId)
    .in("stage", [...openStages])
    .not("follow_up_at", "is", null)
    .gte("follow_up_at", t0)
    .lt("follow_up_at", t1);

  const [overdue, today] = await Promise.all([overdueQ, todayQ]);

  return {
    overdue: overdue.count ?? 0,
    dueToday: today.count ?? 0,
  };
}
