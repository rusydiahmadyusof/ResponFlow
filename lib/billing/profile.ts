import { createClient } from "@/lib/supabase/server";
import { getActiveWorkspaceContext } from "@/lib/workspace/context";
import { cache } from "react";
import {
  leadLimitForPlan,
  parsePlan,
  type Plan,
} from "@/lib/billing/plan";

/**
 * Ensures a `profiles` row exists (default plan `free`). Safe to call once per request (React cache).
 */
export const ensureUserProfile = cache(async (): Promise<void> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { error } = await supabase.from("profiles").insert({
    id: user.id,
    plan: "free",
  });

  if (error && error.code !== "23505") {
    console.error("ensureUserProfile:", error.message);
  }
});

export async function getUserPlan(): Promise<Plan> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return "free";

  const { data } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .maybeSingle();

  return parsePlan(data?.plan);
}

export async function countUserLeads(): Promise<number> {
  const quotaPayload = await fetchWorkspaceQuotaPayload();
  return quotaPayload?.used ?? 0;
}

type QuotaRpcRow = {
  plan: string;
  limit: number;
  used: number;
  owner_id: string | null;
};

async function fetchWorkspaceQuotaPayload(): Promise<QuotaRpcRow | null> {
  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return null;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("workspace_lead_quota", {
    p_workspace_id: ctx.workspaceId,
  });

  if (error || data === null || typeof data !== "object") return null;
  const row = data as Record<string, unknown>;
  const plan = typeof row.plan === "string" ? row.plan : "free";
  const limit = Number(row.limit);
  const used = Number(row.used);
  const owner_id =
    typeof row.owner_id === "string" ? row.owner_id : null;
  if (!Number.isFinite(limit) || !Number.isFinite(used)) return null;
  return { plan, limit, used, owner_id };
}

export type LeadQuota = {
  plan: Plan;
  limit: number;
  used: number;
  remaining: number;
  canAdd: (n: number) => boolean;
};

export async function getLeadQuota(): Promise<LeadQuota> {
  await ensureUserProfile();
  const payload = await fetchWorkspaceQuotaPayload();
  if (payload) {
    const plan = parsePlan(payload.plan);
    const limit = payload.limit;
    const used = payload.used;
    const remaining = Math.max(0, limit - used);
    return {
      plan,
      limit,
      used,
      remaining,
      canAdd: (n: number) => used + n <= limit,
    };
  }

  const plan = await getUserPlan();
  const limit = leadLimitForPlan(plan);
  return {
    plan,
    limit,
    used: 0,
    remaining: limit,
    canAdd: (n: number) => n <= limit,
  };
}

export async function assertCanAddLeads(
  additional: number,
): Promise<{ ok: true } | { ok: false; message: string; quota: LeadQuota }> {
  const quota = await getLeadQuota();
  if (additional <= 0) return { ok: true };
  if (!quota.canAdd(additional)) {
    return {
      ok: false,
      message: `Lead limit reached for the ${quota.plan} plan (${quota.used}/${quota.limit}). Upgrade or remove leads to continue.`,
      quota,
    };
  }
  return { ok: true };
}
