# Daily email digest (F-102)

## What it does

Opt-in users (`profiles.digest_enabled`) receive one email per run with **overdue** and **due today** follow-up counts for their **active workspace**, using the same **Asia/Kuala_Lumpur** boundaries as the app.

## User-facing control

**Billing** → turn digest on/off (calls `set_digest_enabled` RPC).

## Operator setup

1. **Supabase:** apply migration `20260325000000_profiles_digest.sql`.
2. **Resend:** create API key; verify a sending domain or use Resend’s test sender per their docs.
3. **Environment variables** (see `.env.example`):
   - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`
   - `SUPABASE_SERVICE_ROLE_KEY` (server only; never expose to the client)
   - `CRON_SECRET` (long random string)
   - `NEXT_PUBLIC_APP_URL` (production site URL for links in email)
4. **Vercel:** `vercel.json` schedules `GET /api/cron/digest` daily at **01:00 UTC** (~09:00 Kuala Lumpur). Adjust the schedule if needed.
5. **Manual test** (replace host and secret):

```bash
curl -sS -H "Authorization: Bearer YOUR_CRON_SECRET" "https://YOUR_DEPLOYMENT/api/cron/digest"
```

## Behaviour notes

- Skips users without `active_workspace_id` or without an auth email.
- **Minimum 12 hours** between sends per user (`digest_last_sent_at`).
- If `RESEND_*` or service role is missing, the route returns JSON explaining the skip (no crash).
