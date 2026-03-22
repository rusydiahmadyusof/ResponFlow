import { createClient } from "@/lib/supabase/server";
import { getActiveWorkspaceContext } from "@/lib/workspace/context";

export type KpiEventRow = {
  id: string;
  lead_id: string | null;
  event_type: string;
  due_at: string | null;
  completed_at: string;
  on_time: boolean | null;
  created_at: string;
};

/**
 * Returns KPI rows for CSV export / analysis (newest first).
 */
export async function listKpiEventsForExport(
  limit = 10_000,
): Promise<KpiEventRow[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return [];

  const { data, error } = await supabase
    .from("kpi_events")
    .select("id,lead_id,event_type,due_at,completed_at,on_time,created_at")
    .eq("workspace_id", ctx.workspaceId)
    .order("completed_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as KpiEventRow[];
}

/**
 * On-time rate for follow-up completions that had a scheduled due_at.
 * Uses the most recent 5k scored events (pilot-scale).
 */
export async function getFollowUpOnTimeRate(): Promise<{
  total: number;
  onTime: number;
  rate: number | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { total: 0, onTime: 0, rate: null };

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return { total: 0, onTime: 0, rate: null };

  const { data, error } = await supabase
    .from("kpi_events")
    .select("on_time")
    .eq("workspace_id", ctx.workspaceId)
    .eq("event_type", "follow_up_completed")
    .not("on_time", "is", null)
    .order("completed_at", { ascending: false })
    .limit(5000);

  if (error || !data) return { total: 0, onTime: 0, rate: null };

  const total = data.length;
  const onTime = data.filter((r) => r.on_time === true).length;
  return {
    total,
    onTime,
    rate: total > 0 ? onTime / total : null,
  };
}
