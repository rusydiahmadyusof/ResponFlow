import { getFollowUpDayBoundsUtc } from "@/lib/follow-up/buckets";
import { createClient } from "@/lib/supabase/server";
import { getActiveWorkspaceContext } from "@/lib/workspace/context";

const openStages = ["new", "contacted", "follow_up"] as const;

export async function getDashboardStats() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { overdue: 0, dueToday: 0, won: 0, lost: 0 };
  }

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) {
    return { overdue: 0, dueToday: 0, won: 0, lost: 0 };
  }

  const { startTodayUtc, startTomorrowUtc } = getFollowUpDayBoundsUtc();
  const t0 = startTodayUtc.toISOString();
  const t1 = startTomorrowUtc.toISOString();

  const overdueQ = supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", ctx.workspaceId)
    .in("stage", [...openStages])
    .not("follow_up_at", "is", null)
    .lt("follow_up_at", t0);

  const todayQ = supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", ctx.workspaceId)
    .in("stage", [...openStages])
    .not("follow_up_at", "is", null)
    .gte("follow_up_at", t0)
    .lt("follow_up_at", t1);

  const wonQ = supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", ctx.workspaceId)
    .eq("stage", "won");

  const lostQ = supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", ctx.workspaceId)
    .eq("stage", "lost");

  const [overdue, today, won, lost] = await Promise.all([
    overdueQ,
    todayQ,
    wonQ,
    lostQ,
  ]);

  return {
    overdue: overdue.count ?? 0,
    dueToday: today.count ?? 0,
    won: won.count ?? 0,
    lost: lost.count ?? 0,
  };
}
