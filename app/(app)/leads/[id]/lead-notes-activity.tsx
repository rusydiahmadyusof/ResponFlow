import { NoteForm } from "@/app/(app)/leads/[id]/note-form";
import type { ActivityRow } from "@/lib/activity/queries";
import type { LeadNote } from "@/lib/notes/queries";

function formatEventLabel(type: string) {
  return type.replace(/_/g, " ");
}

export function LeadNotesActivitySection({
  leadId,
  notes,
  activity,
}: {
  leadId: string;
  notes: LeadNote[];
  activity: ActivityRow[];
}) {
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2">
      <section>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Notes
        </h2>
        <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <NoteForm leadId={leadId} />
          <ul className="mt-6 flex flex-col gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
            {notes.length === 0 ? (
              <li className="text-sm text-zinc-500">No notes yet.</li>
            ) : (
              notes.map((n) => (
                <li key={n.id} className="text-sm">
                  <p className="whitespace-pre-wrap text-zinc-800 dark:text-zinc-200">
                    {n.body}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {new Date(n.created_at).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Activity
        </h2>
        <ol className="mt-4 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          {activity.length === 0 ? (
            <li className="text-sm text-zinc-500">No activity yet.</li>
          ) : (
            activity.map((a) => (
              <li key={a.id} className="border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800">
                <p className="text-sm font-medium capitalize text-zinc-900 dark:text-zinc-100">
                  {formatEventLabel(a.event_type)}
                </p>
                <p className="text-xs text-zinc-500">
                  {new Date(a.created_at).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
                {a.payload && Object.keys(a.payload).length > 0 ? (
                  <pre className="mt-2 max-h-32 overflow-auto rounded bg-zinc-50 p-2 text-xs text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
                    {JSON.stringify(a.payload, null, 2)}
                  </pre>
                ) : null}
              </li>
            ))
          )}
        </ol>
      </section>
    </div>
  );
}
