# EXECUTION_PLAN.md

# ResponFlow Lite — Execution Plan (Web-First MVP)

## 1) Mission

Build a lightweight Malaysian SME web CRM that ensures every WhatsApp lead is followed up on time and tracked to Won/Lost.

## 2) Product Constraints (Must Respect)

- Build web-first only (responsive for mobile browsers).
- Keep MVP scope tight:
  - leads
  - stages
  - follow-up reminders
  - notes/history
  - BM/EN message templates
  - basic dashboard
- No native app in MVP.
- No deep WhatsApp API integration in MVP.
- No accounting/invoicing suite in MVP.
- Optimize for fast shipping and pilot readiness.

## 3) Target User (v1)

- Malaysian micro/SME owner or 1–5 person team.
- Uses WhatsApp as main lead channel.
- Currently tracks leads via chat memory / notebook / spreadsheet.
- Pain: missed leads, delayed follow-ups, poor visibility.

## 4) Success Criteria

Primary KPI:
- On-time follow-up completion rate.

Pilot success threshold:
- At least 3 paying pilot users.
- At least 60% weekly active usage among pilot users.
- At least 2 users say they’d be disappointed if the tool is removed.

## 5) System Scope (v1)

Core modules:
1. Auth + account
2. Leads CRUD
3. Pipeline stages
4. Follow-up queue
5. Lead notes + activity log
6. Message templates (BM/EN)
7. Dashboard

## 6) Suggested Tech Stack

- Frontend: Next.js (App Router)
- Backend/DB/Auth: Supabase
- Hosting: Vercel
- Scheduled jobs: Supabase cron / serverless cron
- Email digest (optional v1.1): Resend or equivalent

## 7) Architecture (Simple)

- Client: Next.js pages/components
- API/Server actions: CRUD + business rules
- Database: PostgreSQL (Supabase)
- Auth: Supabase Auth
- RLS: enforce per-user/workspace ownership

## 8) Data Entities (MVP Baseline)

- users
- workspaces (optional in v1; can start with single-user ownership)
- leads
- lead_notes
- message_templates
- activity_logs

## 9) Stage Definitions

- New: just created, no outreach yet
- Contacted: first contact attempt done
- Follow-up: requires future follow-up action
- Won: converted/successful
- Lost: closed not converted

Rule:
- Won/Lost are terminal states unless manually reopened.

## 10) Milestone Plan

Milestone 1 (Day 1–2):
- Project setup
- Auth
- DB schema
- Basic layout/navigation

Milestone 2 (Day 3–4):
- Leads CRUD
- Stage updates
- Follow-up date field

Milestone 3 (Day 5):
- Due today / overdue / upcoming views

Milestone 4 (Day 6):
- Notes + activity log

Milestone 5 (Day 7):
- Dashboard + responsive polish

Milestone 6 (Day 8+):
- Pilot onboarding tools (seed data, CSV import/export basic)
- Bug fixes + reliability pass

## 11) Risks & Mitigation

Risk: scope creep
- Mitigation: strict no-go list and ticket lock.

Risk: low adoption
- Mitigation: fast onboarding, one-screen “today tasks”, manual pilot support.

Risk: overengineering
- Mitigation: avoid abstractions not needed by current tickets.

## 12) Definition of Done (MVP)

MVP is done when:
- A user can sign up, create leads, assign stages, set follow-up dates.
- User can see due/overdue follow-ups and update outcomes.
- User can add notes/history and use BM/EN snippets.
- User can view basic dashboard metrics.
- App is deployed and usable by pilot users on phone browser and desktop.

## 13) Launch Readiness Checklist

- Privacy Policy and Terms published.
- Basic support channel set (email/WhatsApp).
- Crash-free smoke test done on common browsers.
- Pilot onboarding script prepared.
- KPI tracking visible in app/admin.