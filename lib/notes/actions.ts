"use server";

import { recordActivity } from "@/lib/activity/record";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export type NoteActionResult =
  | { ok: true }
  | { ok: false; error: string };

const schema = z.object({
  lead_id: z.string().uuid(),
  body: z.string().trim().min(1, "Note cannot be empty"),
});

export async function createNote(
  _prev: NoteActionResult | undefined,
  formData: FormData,
): Promise<NoteActionResult> {
  const parsed = schema.safeParse({
    lead_id: formData.get("lead_id"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid note." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { lead_id, body } = parsed.data;

  const { error } = await supabase.from("lead_notes").insert({
    lead_id,
    owner_id: user.id,
    author_id: user.id,
    body,
  });

  if (error) {
    return { ok: false, error: error.message || "Could not save note." };
  }

  await recordActivity(supabase, {
    leadId: lead_id,
    eventType: "note_created",
    payload: { preview: body.slice(0, 120) },
  });

  revalidatePath(`/leads/${lead_id}`);
  return { ok: true };
}
