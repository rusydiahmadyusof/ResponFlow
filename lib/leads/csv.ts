import { leadStages } from "@/lib/leads/validation";
import { z } from "zod";

export const LEAD_CSV_TEMPLATE_HEADERS = [
  "name",
  "phone",
  "source",
  "stage",
  "follow_up_at",
  "value_estimate",
] as const;

export const LEAD_CSV_EXPORT_HEADERS = [
  ...LEAD_CSV_TEMPLATE_HEADERS,
  "is_demo",
] as const;

export function escapeCsvCell(
  value: string | number | boolean | null | undefined,
): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const importRowSchema = z.object({
  name: z.string().trim().min(1),
  phone: z.string().trim().min(1),
  source: z
    .string()
    .optional()
    .transform((v) => {
      if (v == null || v.trim() === "") return null;
      return v.trim();
    }),
  stage: z
    .string()
    .trim()
    .transform((s) => s.toLowerCase())
    .pipe(z.enum(leadStages)),
  follow_up_at: z
    .string()
    .optional()
    .transform((v) => {
      if (v == null || v.trim() === "") return null;
      const t = v.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return `${t}T00:00:00.000Z`;
      const d = new Date(t);
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }),
  value_estimate: z
    .string()
    .optional()
    .transform((v) => {
      if (v == null || v.trim() === "") return null;
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    }),
});

export type ParsedLeadRow =
  | { ok: true; row: z.infer<typeof importRowSchema> }
  | { ok: false; error: string };

export function parseLeadImportRow(
  record: Record<string, string>,
): ParsedLeadRow {
  const parsed = importRowSchema.safeParse({
    name: record.name,
    phone: record.phone,
    source: record.source,
    stage: record.stage,
    follow_up_at: record.follow_up_at,
    value_estimate: record.value_estimate,
  });
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? "Invalid row";
    return { ok: false, error: msg };
  }
  if (
    parsed.data.follow_up_at === null &&
    record.follow_up_at &&
    record.follow_up_at.trim() !== ""
  ) {
    return { ok: false, error: "Invalid follow_up_at date" };
  }
  return { ok: true, row: parsed.data };
}

export function normalizeHeader(h: string) {
  return h.trim().toLowerCase().replace(/\s+/g, "_");
}

export function rowToRecord(
  headers: string[],
  cells: string[],
): Record<string, string> {
  const o: Record<string, string> = {};
  headers.forEach((h, i) => {
    o[h] = cells[i] ?? "";
  });
  return o;
}

export function isKnownLeadImportHeader(h: string): boolean {
  const n = normalizeHeader(h);
  return (LEAD_CSV_TEMPLATE_HEADERS as readonly string[]).includes(n);
}
