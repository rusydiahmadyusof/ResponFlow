import { createClient } from "@/lib/supabase/server";
import { cache } from "react";

export type WorkspaceRole = "owner" | "member";

export type ActiveWorkspaceContext = {
  workspaceId: string;
  role: WorkspaceRole;
};

/**
 * Current user's selected workspace (profiles.active_workspace_id) and their role.
 */
export const getActiveWorkspaceContext = cache(
  async (): Promise<ActiveWorkspaceContext | null> => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("active_workspace_id")
      .eq("id", user.id)
      .maybeSingle();

    const ws = profile?.active_workspace_id;
    if (!ws) return null;

    const { data: row } = await supabase
      .from("workspace_members")
      .select("role")
      .eq("workspace_id", ws)
      .eq("user_id", user.id)
      .maybeSingle();

    if (!row?.role) return null;
    const role = row.role as WorkspaceRole;
    if (role !== "owner" && role !== "member") return null;

    return { workspaceId: ws, role };
  },
);

export async function requireActiveWorkspaceId(): Promise<string> {
  const ctx = await getActiveWorkspaceContext();
  if (!ctx) {
    throw new Error("No active workspace. Try signing out and back in.");
  }
  return ctx.workspaceId;
}

export type WorkspaceMembershipRow = {
  workspace_id: string;
  role: WorkspaceRole;
  workspaces: { name: string } | null;
};

export async function listMyWorkspaceMemberships(): Promise<
  WorkspaceMembershipRow[]
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: rows, error } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", user.id);

  if (error || !rows?.length) return [];

  const ids = [...new Set(rows.map((r) => r.workspace_id))];
  const { data: wss } = await supabase
    .from("workspaces")
    .select("id, name")
    .in("id", ids);

  const nameById = new Map((wss ?? []).map((w) => [w.id, w.name]));

  return rows.map((r) => ({
    workspace_id: r.workspace_id,
    role: r.role as WorkspaceRole,
    workspaces: { name: nameById.get(r.workspace_id) ?? "Workspace" },
  }));
}

export type WorkspaceMemberRow = {
  user_id: string;
  role: WorkspaceRole;
};

export async function listMembersInWorkspace(
  workspaceId: string,
): Promise<WorkspaceMemberRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("workspace_members")
    .select("user_id, role")
    .eq("workspace_id", workspaceId)
    .order("role", { ascending: true })
    .order("user_id", { ascending: true });

  if (error || !data) return [];
  return data as WorkspaceMemberRow[];
}
