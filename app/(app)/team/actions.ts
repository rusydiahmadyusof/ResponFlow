"use server";

import { createClient } from "@/lib/supabase/server";
import {
  getActiveWorkspaceContext,
  listMembersInWorkspace,
} from "@/lib/workspace/context";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export type TeamActionResult =
  | { ok: true; message?: string; token?: string }
  | { ok: false; error: string };

export async function setActiveWorkspaceAction(
  formData: FormData,
): Promise<void> {
  const raw = formData.get("workspace_id");
  const parsed = z.string().uuid().safeParse(raw);
  if (!parsed.success) return;

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_active_workspace", {
    p_workspace_id: parsed.data,
  });

  if (error) return;

  revalidatePath("/", "layout");
  revalidatePath("/team");
}

export async function createWorkspaceInviteAction(): Promise<TeamActionResult> {
  const ctx = await getActiveWorkspaceContext();
  if (!ctx) return { ok: false, error: "No active workspace." };
  if (ctx.role !== "owner") {
    return { ok: false, error: "Only workspace owners can create invites." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const expires = new Date();
  expires.setUTCDate(expires.getUTCDate() + 7);

  const { data, error } = await supabase
    .from("workspace_invites")
    .insert({
      workspace_id: ctx.workspaceId,
      created_by: user.id,
      expires_at: expires.toISOString(),
    })
    .select("token")
    .single();

  if (error || !data?.token) {
    return { ok: false, error: error?.message || "Could not create invite." };
  }

  revalidatePath("/team");
  return { ok: true, token: data.token };
}

export async function removeWorkspaceMemberAction(
  formData: FormData,
): Promise<void> {
  const ctx = await getActiveWorkspaceContext();
  if (!ctx || ctx.role !== "owner") return;

  const uid = z.string().uuid().safeParse(formData.get("user_id"));
  if (!uid.success) return;

  const members = await listMembersInWorkspace(ctx.workspaceId);
  const target = members.find((m) => m.user_id === uid.data);
  if (!target || target.role !== "member") return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("workspace_members")
    .delete()
    .eq("workspace_id", ctx.workspaceId)
    .eq("user_id", uid.data);

  if (error) return;

  revalidatePath("/team");
}

export async function acceptWorkspaceInviteAction(
  _prev: TeamActionResult | undefined,
  formData: FormData,
): Promise<TeamActionResult> {
  const token = z.string().uuid().safeParse(formData.get("token"));
  if (!token.success) return { ok: false, error: "Invalid invite link." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("accept_workspace_invite", {
    p_token: token.data,
  });

  if (error) {
    return { ok: false, error: error.message || "Could not accept invite." };
  }

  const row = data as {
    ok?: boolean;
    error?: string;
    workspace_id?: string;
  };
  if (!row?.ok) {
    return {
      ok: false,
      error:
        typeof row?.error === "string" ? row.error : "Invite could not be used.",
    };
  }

  if (row.workspace_id && typeof row.workspace_id === "string") {
    await supabase.rpc("set_active_workspace", {
      p_workspace_id: row.workspace_id,
    });
  }

  revalidatePath("/", "layout");
  revalidatePath("/team");
  return { ok: true, message: "You joined the workspace." };
}
