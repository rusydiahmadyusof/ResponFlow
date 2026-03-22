import {
  escapeCsvCell,
  LEAD_CSV_TEMPLATE_HEADERS,
} from "@/lib/leads/csv";
import { NextResponse } from "next/server";

const SAMPLE = [
  "Ahmad Demo",
  "+60121234567",
  "WhatsApp",
  "new",
  "",
  "199.5",
];

export async function GET() {
  const header = LEAD_CSV_TEMPLATE_HEADERS.join(",");
  const example = LEAD_CSV_TEMPLATE_HEADERS.map((_, i) =>
    escapeCsvCell(SAMPLE[i] ?? ""),
  ).join(",");

  const csv = [
    header,
    example,
    "# stage: new | contacted | follow_up | won | lost",
    "# follow_up_at: ISO-8601 or YYYY-MM-DD (optional)",
  ].join("\r\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="responflow-leads-import-template.csv"',
      "Cache-Control": "no-store",
    },
  });
}
