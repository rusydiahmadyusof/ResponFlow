"use server";

import { assertCanAddLeads } from "@/lib/billing/profile";
import { createClient } from "@/lib/supabase/server";
import { requireActiveWorkspaceId } from "@/lib/workspace/context";
import { revalidatePath } from "next/cache";

export type DemoSeedResult =
  | { ok: true; count: number }
  | { ok: false; error: string };

function addDays(d: Date, days: number) {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() + days);
  return x;
}

export async function seedDemoLeads(): Promise<DemoSeedResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  let workspaceId: string;
  try {
    workspaceId = await requireActiveWorkspaceId();
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "No active workspace.",
    };
  }

  await supabase
    .from("leads")
    .delete()
    .eq("workspace_id", workspaceId)
    .eq("is_demo", true);

  const quotaCheck = await assertCanAddLeads(4);
  if (!quotaCheck.ok) {
    return { ok: false, error: quotaCheck.message };
  }

  const now = new Date();
  const rows = [
    {
      owner_id: user.id,
      workspace_id: workspaceId,
      is_demo: true,
      name: "Aisyah — Demo (tuition)",
      phone: "+60123456781",
      source: "Demo / WhatsApp",
      stage: "new" as const,
      follow_up_at: addDays(now, 2).toISOString(),
      value_estimate: 480,
    },
    {
      owner_id: user.id,
      workspace_id: workspaceId,
      is_demo: true,
      name: "Raj — Demo (wedding)",
      phone: "+60199887766",
      source: "Demo / Instagram",
      stage: "contacted" as const,
      follow_up_at: addDays(now, -1).toISOString(),
      value_estimate: 3500,
    },
    {
      owner_id: user.id,
      workspace_id: workspaceId,
      is_demo: true,
      name: "Kak Siti — Demo (katering)",
      phone: "+60127778899",
      source: "Demo / Referral",
      stage: "follow_up" as const,
      follow_up_at: addDays(now, 0).toISOString(),
      value_estimate: 1200,
    },
    {
      owner_id: user.id,
      workspace_id: workspaceId,
      is_demo: true,
      name: "Wei Ming — Demo (servis AC)",
      phone: "+60163334455",
      source: "Demo / Facebook",
      stage: "new" as const,
      follow_up_at: addDays(now, 5).toISOString(),
      value_estimate: null,
    },
  ];

  const { error, data } = await supabase.from("leads").insert(rows).select("id");

  if (error) {
    return { ok: false, error: error.message || "Insert failed." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/leads");
  revalidatePath("/follow-up");
  return { ok: true, count: data?.length ?? rows.length };
}
