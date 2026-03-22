import type { AppDictionary } from "@/lib/i18n/dictionaries";
import type { WorkspaceMembershipRow } from "@/lib/workspace/context";
import { setActiveWorkspaceAction } from "./actions";

export function WorkspaceSwitchForm({
  memberships,
  activeWorkspaceId,
  dict,
}: {
  memberships: WorkspaceMembershipRow[];
  activeWorkspaceId: string;
  dict: AppDictionary["team"];
}) {
  if (memberships.length < 2) return null;

  return (
    <form
      action={setActiveWorkspaceAction}
      className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {dict.sectionSwitch}
      </h2>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <label className="block min-w-[12rem] flex-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          {dict.switchLabel}
          <select
            name="workspace_id"
            defaultValue={activeWorkspaceId}
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            {memberships.map((m) => (
              <option key={m.workspace_id} value={m.workspace_id}>
                {m.workspaces?.name ?? "Workspace"} ({m.role})
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {dict.switchSubmit}
        </button>
      </div>
    </form>
  );
}
