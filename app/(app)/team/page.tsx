import { getServerDictionary } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import {
  getActiveWorkspaceContext,
  listMembersInWorkspace,
  listMyWorkspaceMemberships,
} from "@/lib/workspace/context";
import { redirect } from "next/navigation";
import { removeWorkspaceMemberAction } from "./actions";
import { InvitePanel } from "./invite-panel";
import { WorkspaceSwitchForm } from "./workspace-switch-form";

function shortId(id: string) {
  return `${id.slice(0, 8)}…`;
}

export default async function TeamPage() {
  const { dict } = await getServerDictionary();
  const T = dict.team;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/team");

  const ctx = await getActiveWorkspaceContext();
  if (!ctx) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          {T.title}
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          No workspace is linked to your profile yet. Try signing out and back
          in after your administrator runs the latest database migration.
        </p>
      </div>
    );
  }

  const [memberships, members] = await Promise.all([
    listMyWorkspaceMemberships(),
    listMembersInWorkspace(ctx.workspaceId),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {T.title}
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {T.subtitle}
      </p>

      <WorkspaceSwitchForm
        memberships={memberships}
        activeWorkspaceId={ctx.workspaceId}
        dict={T}
      />

      <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {T.sectionMembers}
        </h2>
        <ul className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
          {members.map((m) => {
            const isYou = m.user_id === user.id;
            const canRemove =
              ctx.role === "owner" && m.role === "member" && !isYou;
            return (
              <li
                key={m.user_id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
              >
                <div>
                  <span className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    {T.colUser}: {shortId(m.user_id)}
                  </span>
                  {isYou ? (
                    <span className="ml-2 rounded bg-emerald-600/15 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                      {T.badgeYou}
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {T.colRole}:{" "}
                    {m.role === "owner" ? T.roleOwner : T.roleMember}
                  </span>
                  {canRemove ? (
                    <form action={removeWorkspaceMemberAction}>
                      <input type="hidden" name="user_id" value={m.user_id} />
                      <button
                        type="submit"
                        className="text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                      >
                        {T.remove}
                      </button>
                    </form>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {ctx.role === "owner" ? <InvitePanel dict={T} /> : null}
    </div>
  );
}
