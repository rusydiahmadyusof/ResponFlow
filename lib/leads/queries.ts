import { createClient } from "@/lib/supabase/server";
import type { LeadStage } from "@/lib/leads/validation";
import { getActiveWorkspaceContext } from "@/lib/workspace/context";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  source: string | null;
  stage: LeadStage;
  follow_up_at: string | null;
  value_estimate: number | null;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
};

function ilikePattern(raw: string) {
  const cleaned = raw.trim().replace(/[%_]/g, "");
  if (!cleaned) return null;
  return `%${cleaned}%`;
}

export async function listLeads(opts: {
  stage?: LeadStage | "all";
  q?: string;
}): Promise<Lead[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return [];

  let query = supabase
    .from("leads")
    .select(
      "id,name,phone,source,stage,follow_up_at,value_estimate,is_demo,created_at,updated_at",
    )
    .eq("workspace_id", ctx.workspaceId)
    .order("updated_at", { ascending: false });

  if (opts.stage && opts.stage !== "all") {
    query = query.eq("stage", opts.stage);
  }

  const pattern = opts.q ? ilikePattern(opts.q) : null;
  if (pattern) {
    query = query.or(`name.ilike.${pattern},phone.ilike.${pattern}`);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as Lead[];
}

export async function listAllLeadsForOwner(): Promise<Lead[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return [];

  const { data, error } = await supabase
    .from("leads")
    .select(
      "id,name,phone,source,stage,follow_up_at,value_estimate,is_demo,created_at,updated_at",
    )
    .eq("workspace_id", ctx.workspaceId)
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return data as Lead[];
}

export async function getLead(id: string): Promise<Lead | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return null;

  const { data, error } = await supabase
    .from("leads")
    .select(
      "id,name,phone,source,stage,follow_up_at,value_estimate,is_demo,created_at,updated_at",
    )
    .eq("id", id)
    .eq("workspace_id", ctx.workspaceId)
    .maybeSingle();

  if (error || !data) return null;
  return data as Lead;
}
