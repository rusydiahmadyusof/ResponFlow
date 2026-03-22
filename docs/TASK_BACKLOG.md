# TASK_BACKLOG.md

# ResponFlow Lite — Task Backlog

Legend:
- Priority: P0 (must), P1 (should), P2 (later)
- Type: FE, BE, DB, QA, OPS
- Status: TODO / IN_PROGRESS / DONE

## Epic A — Foundation

### F-001 Project Bootstrap
- Priority: P0
- Type: FE/BE
- Status: DONE
- Description:
  - Initialize Next.js project
  - Set coding standards and env config
  - Set deployment target (Vercel)
- Acceptance Criteria:
  - Project runs locally
  - CI/build passes
  - Environment variables documented

### F-002 Auth Integration
- Priority: P0
- Type: BE/FE
- Status: DONE
- Description:
  - Implement Supabase auth
  - Basic login/signup/logout flow
- Acceptance Criteria:
  - User can sign up and log in
  - Protected routes enforce auth
  - Logout clears session correctly

### F-003 Base App Layout
- Priority: P0
- Type: FE
- Status: DONE
- Description:
  - Build shell layout (sidebar/topbar/mobile nav)
- Acceptance Criteria:
  - Navigation works on desktop/mobile
  - Active page indication visible
  - No horizontal overflow on small screens

---

## Epic B — Core Leads

### F-010 Lead Data Model
- Priority: P0
- Type: DB
- Status: DONE
- Description:
  - Create leads table with required fields
- Required Fields:
  - id, owner_id/workspace_id, name, phone, source, stage, follow_up_at, value_estimate, created_at, updated_at
- Acceptance Criteria:
  - Migration runs successfully
  - Required constraints/indexes applied
  - Stage enum validated

### F-011 Lead CRUD APIs
- Priority: P0
- Type: BE
- Status: DONE
- Description:
  - Implement create/read/update/delete lead operations
- Acceptance Criteria:
  - CRUD operations pass integration tests
  - Ownership checks enforced
  - Invalid payloads return clear errors

### F-012 Lead List UI
- Priority: P0
- Type: FE
- Status: DONE
- Description:
  - Display leads table/list with filters
- Acceptance Criteria:
  - User sees own leads only
  - Filter by stage works
  - Search by name/phone works (basic)

### F-013 Lead Detail Panel/Page
- Priority: P0
- Type: FE
- Status: DONE
- Description:
  - Show lead fields + edit form
- Acceptance Criteria:
  - Stage and follow-up date editable
  - Save persists immediately
  - Validation errors shown inline

---

## Epic C — Follow-up Workflow

### F-020 Follow-up Queue Logic
- Priority: P0
- Type: BE/DB
- Status: DONE
- Description:
  - Define due buckets: overdue, today, upcoming
- Acceptance Criteria:
  - Bucket assignment is correct with timezone handling
  - Queries are performant for expected pilot volumes

### F-021 Follow-up Queue UI
- Priority: P0
- Type: FE
- Status: DONE
- Description:
  - Dedicated page/cards for overdue/today/upcoming
- Acceptance Criteria:
  - Overdue clearly highlighted
  - One-click action to open/update lead
  - Empty states are clear and helpful

### F-022 Complete Follow-up Action
- Priority: P0
- Type: FE/BE
- Status: DONE
- Description:
  - User can record follow-up done and set next date or close stage
- Acceptance Criteria:
  - Action updates activity log
  - KPI event recorded
  - UI confirmation shown

---

## Epic D — Notes, Activity, Templates

### F-030 Notes Model + API
- Priority: P0
- Type: DB/BE
- Status: DONE
- Description:
  - Add lead_notes table and endpoints
- Acceptance Criteria:
  - Notes linked to lead + author
  - Create/list works reliably
  - Unauthorized access blocked

### F-031 Activity Log
- Priority: P0
- Type: DB/BE
- Status: DONE
- Description:
  - Record stage changes, follow-up updates, note creation
- Acceptance Criteria:
  - Major events are logged consistently
  - Activity ordered by timestamp descending

### F-032 Templates (BM/EN)
- Priority: P0
- Type: DB/FE/BE
- Status: DONE
- Description:
  - Save and reuse message snippets in BM/EN
- Acceptance Criteria:
  - User can create/edit/delete snippets
  - User can copy snippet quickly from lead page
  - Language label visible

---

## Epic E — Dashboard & Metrics

### F-040 Dashboard Summary
- Priority: P0
- Type: FE/BE
- Status: DONE
- Description:
  - Display overdue, due today, won/lost counts
- Acceptance Criteria:
  - Metrics load under 2s for pilot data size
  - Values match source data queries

### F-041 KPI Tracking Events
- Priority: P1
- Type: BE/OPS
- Status: DONE
- Description:
  - Track follow-up completion timing events
- Acceptance Criteria:
  - Can compute on-time follow-up completion rate
  - Events exportable for analysis

---

## Epic F — Usability & Pilot Enablement

### F-050 Demo Seed Data
- Priority: P1
- Type: BE/OPS
- Status: DONE
- Description:
  - Optional demo records for first-time users
- Acceptance Criteria:
  - User can start with sample leads
  - Seed data clearly marked as demo

### F-051 CSV Import/Export Basic
- Priority: P1
- Type: FE/BE
- Status: DONE
- Description:
  - Import leads via CSV and export leads
- Acceptance Criteria:
  - CSV template provided
  - Validation and error rows explained
  - Export includes key lead fields

### F-052 Bilingual UI Labels (Core)
- Priority: P1
- Type: FE
- Status: DONE
- Description:
  - Core screens in BM/EN toggle or selected locale
- Acceptance Criteria:
  - Core nav + lead/follow-up screens translated
  - No broken text overflow in BM

---

## Epic G — Trust, Legal, Ops

### F-060 Legal Pages
- Priority: P0
- Type: FE
- Status: DONE
- Description:
  - Privacy Policy + Terms pages
- Acceptance Criteria:
  - Accessible from app footer/login
  - Content reviewed for scope disclaimers

### F-061 Data Ownership Enforcement
- Priority: P0
- Type: DB/BE
- Status: DONE
- Description:
  - Enforce RLS or equivalent ownership checks
- Acceptance Criteria:
  - Cross-account access attempts fail
  - Security test cases pass

### F-062 Backup and Recovery Runbook
- Priority: P1
- Type: OPS
- Status: DONE
- Description:
  - Define backup schedule and restore steps
- Acceptance Criteria:
  - Runbook documented
  - At least one restore drill completed

---

## Epic H — Post-MVP (Do Not Start Before Pilot Signals)

### F-100 Billing/Plans
- Priority: P2
- Type: BE/FE
- Status: DONE
- Description:
  - `profiles` table with `plan` (free | pilot | pro), RLS (read/insert own; no client UPDATE)
  - Soft lead limits enforced on create, CSV import, demo seed; default profile row on app load
  - `/billing` usage UI; optional upgrade URL; Stripe webhook route stub (verify with SDK in prod)
- Acceptance Criteria:
  - Migration applies; new users get `free` profile
  - Over-limit create/import/demo blocked with clear message
  - Billing page shows plan and usage

### F-101 Team Members/Roles
- Priority: P2
- Type: BE/FE
- Status: DONE
- Description:
  - `workspaces`, `workspace_members` (owner | member), `workspace_invites` (7-day token)
  - Leads, notes, activity, KPI scoped by `workspace_id` + RLS; `profiles.active_workspace_id` + RPCs `set_active_workspace`, `accept_workspace_invite`, `workspace_lead_quota`
  - `/team` (members, switch workspace, owner invite link) and `/team/join?token=…`
- Acceptance Criteria:
  - Migration backfills workspace per existing user/leads; new profiles get workspace via trigger
  - Members see/edit shared leads; templates stay per-user
  - Lead limits use workspace owner’s plan (RPC)

### F-102 Email Digest Reminders
- Priority: P2
- Type: BE/OPS
- Status: DONE
- Description:
  - `profiles.digest_enabled` (opt-in) + `digest_last_sent_at`; RPC `set_digest_enabled`
  - Billing UI toggle; `GET /api/cron/digest` (Bearer `CRON_SECRET`) uses service role + Resend HTTP API
  - Counts match dashboard follow-up boundaries (workspace-scoped)
- Acceptance Criteria:
  - Migration applies; user can enable/disable without changing plan
  - Cron returns 401 without secret; sends only when Resend + service role configured
  - Doc: `docs/DIGEST_CRON.md`, `vercel.json` schedule

### F-103 WhatsApp API Integrations
- Priority: P2
- Type: BE/OPS
- Status: DONE
- Description:
  - `wa.me` click-to-chat from lead detail + follow-up queue (Malaysia-oriented normalisation)
  - `GET|POST /api/webhooks/whatsapp` — Meta verify token + optional `X-Hub-Signature-256` check; POST acknowledges JSON (no inbound automation yet)
- Acceptance Criteria:
  - Runbook: `docs/WHATSAPP_RUNBOOK.md`; env vars in `.env.example`
  - Webhook returns challenge when verify token matches; POST rejects bad signature when `WHATSAPP_APP_SECRET` set

---

## Non-Goals (Explicit)

- Native iOS/Android apps in MVP
- Full quote/invoice accounting workflows
- AI-heavy automation system
- Enterprise admin hierarchy
- Marketplace integrations

---

## Sprint Rule

Only pull P1/P2 tickets after:
1. All P0 tickets are done, and
2. Pilot users confirm core workflow value.