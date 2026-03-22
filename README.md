# ResponFlow Lite

Web-first mini CRM for Malaysian SMEs managing WhatsApp leads (MVP). Product requirements live in [`docs/PRD.md`](docs/PRD.md); execution order in [`docs/TASK_BACKLOG.md`](docs/TASK_BACKLOG.md).

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript + Tailwind CSS
- Auth/data target: [Supabase](https://supabase.com/) (see backlog)
- Hosting target: [Vercel](https://vercel.com/)

## Prerequisites

- Node.js 20+
- npm 10+

## Environment variables

1. Copy `.env.example` to `.env.local`.
2. Fill in values from your Supabase project (**Settings → API**).

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for auth/DB) | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for auth/DB) | Public anon key (RLS applies) |

Never commit `.env.local` or service role keys.

### Sign up / login shows a generic error

The auth forms only show **“Something went wrong”** when something **throws** before Supabase returns a normal error—most often:

1. **Missing env** — `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` not set (or dev server not restarted after adding `.env.local`).
2. **Bad URL / offline project** — typo in the URL, or the Supabase project is paused; the browser then fails to fetch.

After a small UX fix, the form should show a clearer line about configuration or network; check the browser **Console** for `signup:` / `login:` logs.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm start        # production server after build
```

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repo in Vercel; framework preset **Next.js**.
3. Add the same environment variables as in `.env.example` (production values from Supabase).

## CI

GitHub Actions runs `lint` and `build` on pushes and pull requests to `main`/`master` (see `.github/workflows/ci.yml`).

## Database migrations (Supabase)

Apply SQL in `supabase/migrations/` in order via the Supabase SQL editor or CLI (`supabase db push`). Tables include `leads` (with optional `is_demo` for sample data), `lead_notes`, `activity_logs`, `message_templates`, and `kpi_events`.

**Exports (signed-in, cookie session):**

- `GET /api/kpi-events/export` — KPI events CSV  
- `GET /api/leads/export` — leads CSV (`is_demo` column included)  
- `GET /api/leads/import/template` — import template (no auth required)
- `GET|POST /api/webhooks/whatsapp` — Meta WhatsApp Cloud API callback (F-103; see runbook)

**Locale (F-052):** cookie `rf_locale` = `en` | `bm`; toggle in the app shell.

**Ops:** see [`docs/BACKUP_RUNBOOK.md`](docs/BACKUP_RUNBOOK.md) for backup/restore (F-062).

**Email digest (F-102):** optional daily summary — configure Resend + cron per [`docs/DIGEST_CRON.md`](docs/DIGEST_CRON.md) (`vercel.json` schedules `GET /api/cron/digest`).

**WhatsApp (F-103):** in-app **Open in WhatsApp** (`wa.me`) links; Meta webhook stub at `GET|POST /api/webhooks/whatsapp` — see [`docs/WHATSAPP_RUNBOOK.md`](docs/WHATSAPP_RUNBOOK.md).

## Docs

- [`docs/PRD.md`](docs/PRD.md) — product requirements
- [`docs/PRD_Addendum.md`](docs/PRD_Addendum.md) — guardrails and context
- [`docs/EXECUTION_PLAN.md`](docs/EXECUTION_PLAN.md) — delivery plan
- [`docs/TASK_BACKLOG.md`](docs/TASK_BACKLOG.md) — tickets
- [`docs/ACCEPTANCE_TESTS.md`](docs/ACCEPTANCE_TESTS.md) — manual QA script
- [`docs/BACKUP_RUNBOOK.md`](docs/BACKUP_RUNBOOK.md) — backup & recovery
- [`docs/DIGEST_CRON.md`](docs/DIGEST_CRON.md) — daily email digest (cron + Resend)
- [`docs/WHATSAPP_RUNBOOK.md`](docs/WHATSAPP_RUNBOOK.md) — WhatsApp (`wa.me` + Cloud API webhook stub)
