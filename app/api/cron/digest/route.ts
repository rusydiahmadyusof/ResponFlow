import { getWorkspaceFollowUpDigestCounts } from "@/lib/digest/workspace-counts";
import {
  digestEmailFromAddress,
  sendDigestEmailViaResend,
} from "@/lib/digest/send-resend";
import { FOLLOW_UP_TIMEZONE } from "@/lib/follow-up/buckets";
import { createServiceRoleClient } from "@/lib/supabase/service";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MIN_INTERVAL_MS = 12 * 60 * 60 * 1000;
const MAX_RECIPIENTS = 200;

function authorizeCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7).trim() : null;
  return token === secret;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET(request: Request) {
  if (!authorizeCron(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY not configured" },
      { status: 503 },
    );
  }

  const from = digestEmailFromAddress();
  if (!from) {
    return NextResponse.json(
      {
        ok: false,
        skipped: true,
        reason: "RESEND_FROM_EMAIL not set",
      },
      { status: 200 },
    );
  }

  if (!process.env.RESEND_API_KEY?.trim()) {
    return NextResponse.json(
      {
        ok: false,
        skipped: true,
        reason: "RESEND_API_KEY not set",
      },
      { status: 200 },
    );
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? "";
  const followUpHref = appUrl ? `${appUrl}/follow-up` : "#";

  const { data: rows, error: qErr } = await admin
    .from("profiles")
    .select("id, active_workspace_id, digest_last_sent_at, digest_enabled")
    .eq("digest_enabled", true)
    .not("active_workspace_id", "is", null)
    .limit(MAX_RECIPIENTS);

  if (qErr || !rows) {
    return NextResponse.json(
      { error: qErr?.message ?? "Failed to load profiles" },
      { status: 500 },
    );
  }

  const now = Date.now();
  let sent = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const row of rows) {
    const userId = row.id as string;
    const workspaceId = row.active_workspace_id as string;
    const lastRaw = row.digest_last_sent_at as string | null;
    if (lastRaw) {
      const last = new Date(lastRaw).getTime();
      if (!Number.isNaN(last) && now - last < MIN_INTERVAL_MS) {
        skipped++;
        continue;
      }
    }

    const { data: authUser, error: userErr } =
      await admin.auth.admin.getUserById(userId);
    if (userErr || !authUser?.user?.email) {
      skipped++;
      continue;
    }
    const email = authUser.user.email;

    const counts = await getWorkspaceFollowUpDigestCounts(admin, workspaceId);

    const subject = `ResponFlow — ${counts.overdue} overdue, ${counts.dueToday} due today`;
    const html = `
      <div style="font-family:system-ui,sans-serif;max-width:32rem;line-height:1.5;color:#18181b">
        <h1 style="font-size:1.125rem">Daily follow-up digest</h1>
        <p>Your active workspace (${escapeHtml(FOLLOW_UP_TIMEZONE)} day boundaries):</p>
        <ul>
          <li><strong>Overdue</strong>: ${counts.overdue}</li>
          <li><strong>Due today</strong>: ${counts.dueToday}</li>
        </ul>
        <p><a href="${escapeHtml(followUpHref)}">Open follow-up queue</a></p>
        <p style="font-size:0.75rem;color:#71717a">You receive this because digest emails are enabled in Billing. Reply is not monitored.</p>
      </div>
    `.trim();

    const send = await sendDigestEmailViaResend({
      from,
      to: email,
      subject,
      html,
    });

    if (!send.ok) {
      errors.push(`${userId}: ${send.error}`);
      continue;
    }

    const { error: upErr } = await admin
      .from("profiles")
      .update({ digest_last_sent_at: new Date().toISOString() })
      .eq("id", userId);

    if (upErr) {
      errors.push(`${userId}: update last_sent ${upErr.message}`);
      continue;
    }

    sent++;
  }

  return NextResponse.json({
    ok: true,
    scanned: rows.length,
    sent,
    skipped,
    errors: errors.slice(0, 10),
  });
}
