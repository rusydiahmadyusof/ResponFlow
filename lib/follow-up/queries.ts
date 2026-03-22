import type { Lead } from "@/lib/leads/queries";
import { createClient } from "@/lib/supabase/server";
import { getFollowUpDayBoundsUtc, type FollowUpBucket } from "@/lib/follow-up/buckets";
import { getActiveWorkspaceContext } from "@/lib/workspace/context";

const openStages = ["new", "contacted", "follow_up"] as const;

export async function listFollowUpLeads(
  bucket: FollowUpBucket,
): Promise<Lead[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return [];

  const { startTodayUtc, startTomorrowUtc } = getFollowUpDayBoundsUtc();
  const t0 = startTodayUtc.toISOString();
  const t1 = startTomorrowUtc.toISOString();

  let query = supabase
    .from("leads")
    .select(
      "id,name,phone,source,stage,follow_up_at,value_estimate,is_demo,created_at,updated_at",
    )
    .eq("workspace_id", ctx.workspaceId)
    .in("stage", [...openStages])
    .not("follow_up_at", "is", null);

  if (bucket === "overdue") {
    query = query.lt("follow_up_at", t0);
  } else if (bucket === "today") {
    query = query.gte("follow_up_at", t0).lt("follow_up_at", t1);
  } else {
    query = query.gte("follow_up_at", t1);
  }

  const { data, error } = await query.order("follow_up_at", { ascending: true });

  if (error || !data) return [];
  return data as Lead[];
}
