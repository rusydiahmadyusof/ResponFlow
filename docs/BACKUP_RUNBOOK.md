# Backup and Recovery Runbook (ResponFlow Lite)

**Ticket:** F-062 · **Stack:** Supabase (Postgres + Auth) · **App:** Vercel (stateless)

This document satisfies the P1 requirement to define backup expectations and restore steps. **Perform at least one restore drill** before pilot go-live and record it under [Restore drill log](#restore-drill-log).

---

## 1) What must be protected

| Asset | Owner | Notes |
|-------|--------|--------|
| PostgreSQL data (leads, notes, templates, activity, KPI events) | Supabase | Primary source of truth |
| Auth users & sessions | Supabase Auth | Tied to same project |
| SQL migrations (schema) | Git repo | Replay in new project if rebuilding |
| Environment secrets | Vercel + Supabase dashboards | Not in git |

---

## 2) Backup schedule (recommended)

| Layer | Default / recommendation |
|--------|---------------------------|
| **Supabase automated backups** | Included on paid plans; **Point-in-Time Recovery (PITR)** on Pro+. Confirm in **Project Settings → Database → Backups**. |
| **Logical exports (optional)** | Weekly `pg_dump` or Supabase **SQL dump / Table Editor export** for critical tables if policy requires off-platform copies. |
| **Application code** | Git `main` branch; tag releases for pilot milestones. |

**Action:** Note your Supabase plan and actual retention window in the [Restore drill log](#restore-drill-log).

---

## 3) Recovery scenarios

### A) Bad migration / bad data (same project)

1. Use Supabase **backups / PITR** to restore the database to a time before the incident (if available on your plan).
2. Alternatively, restore from a logical dump taken before the change.
3. Re-run migrations from `supabase/migrations/` only if you are recreating a **new** empty database (see scenario B).

### B) Total loss of Supabase project (rebuild)

1. Create a new Supabase project.
2. Run all SQL files in `supabase/migrations/` **in filename order** in the SQL editor (or `supabase db push`).
3. Update Vercel env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Redeploy the app. Users must **sign up again** unless you restore Auth from a platform backup that includes auth schema (advanced).

### C) Accidental row deletes

- If RLS-protected tables: restore from backup/PITR; there is no “undelete” in the app.
- Pilot mitigation: export KPI/leads CSV periodically from the app for a lightweight secondary copy.

---

## 4) Restore drill (required once before pilot)

1. **Record:** Supabase project ref, plan tier, backup retention, PITR on/off.
2. **Test:** From the Supabase dashboard, confirm you can **see** backup history and (if on Pro) perform a **PITR restore to a staging branch** or documented equivalent.
3. **Validate:** After any restore test, confirm the app can connect (env vars), sign-in works, and sample queries return expected row counts.
4. **Document outcome** below.

### Restore drill log

| Date | Performed by | Plan / PITR | Action taken | Result (pass/fail) | Notes |
|------|----------------|-------------|--------------|--------------------|-------|
| _Pending_ | | | | | Complete before pilot |

---

## 5) Contacts & escalation

- **Supabase:** [status.supabase.com](https://status.supabase.com) · project support per your plan.
- **Vercel:** deployment rollback does **not** restore database data; use this runbook for data.

---

## 6) Limitations (MVP)

- No automated backup job in this repo; reliance is on **Supabase + git + optional manual CSV exports**.
- Auth users are not exported by the app; full user recovery depends on Supabase backups or support.
