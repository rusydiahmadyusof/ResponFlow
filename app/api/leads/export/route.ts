import {
  escapeCsvCell,
  LEAD_CSV_EXPORT_HEADERS,
} from "@/lib/leads/csv";
import { listAllLeadsForOwner } from "@/lib/leads/queries";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const leads = await listAllLeadsForOwner();
  const header = LEAD_CSV_EXPORT_HEADERS.join(",");
  const lines = leads.map((l) =>
    [
      escapeCsvCell(l.name),
      escapeCsvCell(l.phone),
      escapeCsvCell(l.source),
      escapeCsvCell(l.stage),
      escapeCsvCell(l.follow_up_at),
      escapeCsvCell(l.value_estimate),
      l.is_demo ? "true" : "false",
    ].join(","),
  );

  const csv = [header, ...lines].join("\r\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="responflow-leads.csv"',
      "Cache-Control": "no-store",
    },
  });
}
