import { listKpiEventsForExport } from "@/lib/kpi/queries";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

function csvEscape(value: string | number | boolean | null | undefined) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await listKpiEventsForExport();

  const header = [
    "id",
    "lead_id",
    "event_type",
    "due_at",
    "completed_at",
    "on_time",
    "created_at",
  ];

  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [
        csvEscape(r.id),
        csvEscape(r.lead_id),
        csvEscape(r.event_type),
        csvEscape(r.due_at),
        csvEscape(r.completed_at),
        r.on_time === null ? "" : r.on_time ? "true" : "false",
        csvEscape(r.created_at),
      ].join(","),
    ),
  ];

  const csv = lines.join("\r\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="responflow-kpi-events.csv"',
      "Cache-Control": "no-store",
    },
  });
}
