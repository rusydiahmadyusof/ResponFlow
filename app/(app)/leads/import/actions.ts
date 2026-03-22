"use server";

import { assertCanAddLeads } from "@/lib/billing/profile";
import { parseCsv } from "@/lib/csv/parse-csv";
import {
  normalizeHeader,
  parseLeadImportRow,
  rowToRecord,
} from "@/lib/leads/csv";
import { createClient } from "@/lib/supabase/server";
import { requireActiveWorkspaceId } from "@/lib/workspace/context";
import { revalidatePath } from "next/cache";

export type ImportLeadsResult =
  | { ok: true; inserted: number; skippedLines: string[] }
  | { ok: false; errors: string[] };

function isCommentRow(cells: string[]) {
  const first = cells[0]?.trimStart() ?? "";
  return first.startsWith("#");
}

export async function importLeadsFromCsv(
  _prev: ImportLeadsResult | undefined,
  formData: FormData,
): Promise<ImportLeadsResult> {
  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return { ok: false, errors: ["Choose a CSV file."] };
  }

  const text = await file.text();
  const grid = parseCsv(text)
    .map((row) => row.map((c) => c.trim()))
    .filter((row) => row.some((c) => c !== "") && !isCommentRow(row));

  if (grid.length < 2) {
    return {
      ok: false,
      errors: ["CSV must include a header row and at least one data row."],
    };
  }

  const headerCells = grid[0]!.map(normalizeHeader);
  const missing = ["name", "phone", "stage"].filter(
    (h) => !headerCells.includes(h),
  );
  if (missing.length) {
    return {
      ok: false,
      errors: [`Missing required columns: ${missing.join(", ")}`],
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, errors: ["Not signed in."] };

  const skippedLines: string[] = [];
  let workspaceId: string;
  try {
    workspaceId = await requireActiveWorkspaceId();
  } catch (e) {
    return {
      ok: false,
      errors: [
        e instanceof Error ? e.message : "No active workspace.",
      ],
    };
  }

  const inserts: {
    owner_id: string;
    workspace_id: string;
    name: string;
    phone: string;
    source: string | null;
    stage: string;
    follow_up_at: string | null;
    value_estimate: number | null;
    is_demo: boolean;
  }[] = [];

  for (let i = 1; i < grid.length; i++) {
    const lineNo = i + 1;
    const cells = grid[i]!;
    const rec = rowToRecord(headerCells, cells);
    const parsed = parseLeadImportRow(rec);
    if (!parsed.ok) {
      skippedLines.push(`Line ${lineNo}: ${parsed.error}`);
      continue;
    }
    inserts.push({
      owner_id: user.id,
      workspace_id: workspaceId,
      name: parsed.row.name,
      phone: parsed.row.phone,
      source: parsed.row.source,
      stage: parsed.row.stage,
      follow_up_at: parsed.row.follow_up_at,
      value_estimate: parsed.row.value_estimate,
      is_demo: false,
    });
  }

  if (inserts.length === 0) {
    return {
      ok: false,
      errors:
        skippedLines.length > 0
          ? ["No rows could be imported.", ...skippedLines]
          : ["No rows could be imported."],
    };
  }

  const quotaCheck = await assertCanAddLeads(inserts.length);
  if (!quotaCheck.ok) {
    return {
      ok: false,
      errors: [quotaCheck.message, ...skippedLines],
    };
  }

  const { error } = await supabase.from("leads").insert(inserts);

  if (error) {
    return {
      ok: false,
      errors: [
        error.message || "Database error during import.",
        ...skippedLines,
      ],
    };
  }

  revalidatePath("/leads");
  revalidatePath("/follow-up");
  revalidatePath("/dashboard");

  return { ok: true, inserted: inserts.length, skippedLines };
}
