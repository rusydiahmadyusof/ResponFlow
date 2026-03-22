# PRD Addendum: Execution, Guardrails, and AI Context Pack
_Last updated: 2026-03-21_

This addendum extends the main PRD and is designed for two purposes:
1) Help future-you execute without losing context  
2) Help Cursor/AI assistants immediately understand project intent, constraints, and priorities

---

## A) Project Identity Snapshot (Single Source of Truth)

## Product name (working)
- **ResponFlow Lite** (placeholder; rename later)

## One-line positioning
- A lightweight Malaysian web CRM that helps small businesses follow up WhatsApp leads on time and close more deals.

## Core user
- Malaysian SME owner or small team using WhatsApp as primary lead channel.

## Core pain
- Lost leads due to unstructured chat, delayed follow-up, and no pipeline visibility.

## Core outcome
- Increase on-time follow-up completion and improve lead-to-win conversion.

## Core KPI (north star)
- **Follow-up completion rate on time**

## Stage
- Validation + MVP build (web-first)

---

## B) Product Boundaries (Hard Scope Rules)

These are strict boundaries for v1 to prevent scope creep.

## In scope (v1)
- Lead capture and editing
- Pipeline stages (New, Contacted, Follow-up, Won, Lost)
- Follow-up date and reminder queue
- Notes/history timeline
- BM/EN template snippets
- Basic dashboard
- Responsive web UI

## Out of scope (v1)
- Native mobile apps
- Full WhatsApp API automation
- Deep AI features (lead scoring, auto-reply generation at scale)
- Full invoicing/accounting suite
- Complex role/permission matrix
- Multi-tenant enterprise controls
- External marketplace integrations

## Freeze rule
- No major feature additions unless tied directly to:
  - Activation (first value),
  - Retention (weekly active usage),
  - Monetization (paid conversion).

---

## C) Niche Lock & ICP Definition

## Niche lock period
- Lock to **one niche for first 30 days** (no pivoting across 3-4 verticals simultaneously).

## Initial ICP template
- Team size: 1–5
- Lead volume: 20–300 leads/month
- Channel mix: mostly WhatsApp + some Instagram/Facebook
- Current tool: chat + notebook/sheet
- Pain urgency: complains about missed leads or delayed follow-up weekly

## Niche selection scorecard (pick one)
Score each niche from 1–5:
1. Access to first 20 prospects quickly
2. Pain intensity
3. Willingness to pay
4. Workflow repeatability
5. Referral potential within community

Pick highest total and lock for 30 days.

---

## D) User Journey Definition (MVP-Exact)

## Primary journey
1. User signs up
2. Adds first 3 leads
3. Sets follow-up dates
4. Opens “Due Today”
5. Performs follow-up and updates stage
6. Marks one lead as Won/Lost
7. Views dashboard

## First-value moment
- User sees and completes at least one overdue/due follow-up in app.

## Time-to-value target
- Under 10 minutes from signup to first completed follow-up update.

---

## E) Data Model Baseline (Practical)

Minimum entities for MVP:

1. **users**
   - id, email, name, locale, created_at

2. **workspaces** (optional if single-user MVP can defer)
   - id, owner_user_id, name, created_at

3. **leads**
   - id, workspace_id/user_id, name, phone, source, stage, follow_up_at, value_estimate, created_at, updated_at

4. **lead_notes**
   - id, lead_id, author_user_id, body, created_at

5. **message_templates**
   - id, workspace_id/user_id, language (BM/EN), title, body, created_at

6. **activity_logs**
   - id, lead_id, actor_user_id, event_type, meta_json, created_at

7. **subscriptions** (phase 2)
   - id, workspace_id, plan, status, current_period_end

## Data model rules
- Every lead belongs to exactly one owner/workspace.
- Stage changes should create activity log records.
- Follow-up changes should be auditable in activity log.

---

## F) Security, Privacy, and Trust Baseline

## Access control
- Users can only access their own workspace/leads.

## Sensitive data handling
- Store minimal PII needed for workflow.
- Never store unnecessary customer identity fields.

## Backup and recovery
- Automated daily DB backup.
- Recovery runbook documented (who, how, RTO target).

## Data rights policy
- Export: user can export leads/notes as CSV.
- Deletion: account deletion removes user-owned data (with clear delay policy if needed).
- Retention: define clear retention window.

## Legal pages (must publish before charging)
- Privacy Policy
- Terms of Use
- Contact / Support policy
- Service limitation disclaimer (e.g., not legal/accounting software)

---

## G) Reminder/Notification Strategy (Avoid Half-Build)

## v1 decision (choose one)
- Option 1: In-app reminders only
- Option 2: In-app + daily email summary

Recommended: **In-app + daily email digest** (low complexity, good stickiness).

## Explicitly not in v1
- Real-time push notification
- Complex notification rules per lead state
- WhatsApp message send automation

---

## H) Metrics & Instrumentation Plan

## North-star KPI
- Follow-up completion rate on time

Formula:
- completed_followups_on_or_before_due / total_due_followups

## Activation metrics
- A1: user created 3 leads in first session
- A2: user set at least 1 follow-up date
- A3: user completed at least 1 follow-up action within 24h

## Retention metrics
- W1 retention
- W4 retention
- weekly active workspaces

## Business metrics
- Pilot-to-paid conversion rate
- MRR
- 30-day churn
- average response time for support

## KPI review cadence
- Weekly review every fixed day/time
- Record:
  - Top 3 blockers from users
  - Top 3 product improvements shipped
  - Metric trend vs previous week

---

## I) Pilot Program Design (Critical)

## Pilot size
- 3–5 users in one niche

## Pilot duration
- 14–30 days

## Pilot pricing
- Discounted paid pilot (avoid free-only pilot to validate willingness-to-pay)

## Pilot success thresholds (go/no-go)
- Minimum 3 paying users
- At least 60% weekly active among pilot users
- Positive “would be disappointed if removed” from at least 2 users

## If threshold fails
- Do not add features immediately.
- Run structured interviews first, then revise onboarding/value proposition.

---

## J) Churn and Feedback Operating System

## Inactive trigger
- No login for 7 days OR no lead updates for 7 days

## Recovery flow
1. Gentle reminder
2. “Need help?” support message
3. 5-question mini survey

## Exit interview questions
1. What did you expect this product to do?
2. What blocked daily use?
3. Which step felt confusing?
4. What alternative did you use instead?
5. Would you pay if this specific issue is fixed?

---

## K) Manual Operations Plan (Lean by Design)

Early-stage manual operations are intentional and good.

## Manual tasks allowed in v1
- Importing lead CSV for pilots
- Helping configure templates
- Weekly performance review call
- Support via WhatsApp/email

## Why this matters
- Prevents over-automation too early
- Gives direct learning from user behavior
- Saves development budget

---

## L) GTM Without Paid Ads (Malaysia-lean strategy)

## Channels
- Direct outreach (WhatsApp/IG/FB pages)
- Local business communities/groups
- Founder network referrals

## Offer structure
- “14-day setup + follow-up improvement pilot”
- Clear promise: improve consistency, not “magic automation”

## Referral mechanic
- 1 free month per successful referral

## Messaging anchors
- “Don’t lose leads in chat chaos”
- “See due follow-ups daily”
- “Close more with consistent follow-up”

---

## M) Tech and Delivery Constraints

## Stack recommendation
- Next.js + Supabase + Vercel

## Engineering principles
- Keep architecture simple and modular
- Avoid pre-mature abstraction
- Optimize for iteration speed and reliability
- Add tests for core business logic paths (stage transitions/reminder logic)

## Performance baseline goals
- Main dashboard load under ~2s on normal connection
- Mobile responsive behavior for common screen sizes

---

## N) Risk Register with Mitigations

1. **No paying users after build**
   - Mitigation: paid pilot before full feature expansion

2. **Scope explosion**
   - Mitigation: strict in/out-of-scope checklist each sprint

3. **Generic product positioning**
   - Mitigation: niche language + niche templates + niche onboarding

4. **Integration delays**
   - Mitigation: defer heavy integrations; ship core workflow first

5. **User confusion at onboarding**
   - Mitigation: demo data, guided checklist, short setup wizard

6. **Low trust in new product**
   - Mitigation: clear policy pages, support SLA, visible roadmap progress

---

## O) Feature Kill List (First 6 Weeks)

Do not build these in first 6 weeks:
- Native mobile apps
- Advanced AI lead scoring
- Full quote generator with legal clauses
- Accounting/tax engine
- Marketplace integrations
- Team hierarchy with granular ACL
- Complex automation builders

---

## P) Support and Reliability Policy

## Support SLA (pilot phase)
- Weekdays response within 24 hours

## Incident policy
- Acknowledge critical issues quickly
- Provide ETA + workaround when possible
- Post-incident summary for major failures

---

## Q) Documentation Pack Required Before Launch

1. Product one-pager
2. Onboarding checklist
3. Privacy Policy
4. Terms of Use
5. Pricing page (even if simple)
6. Changelog
7. Known limitations list

---

## R) Cursor AI Context Block (Paste this into future chats)

Use this block when starting new project chat sessions:

---
Project context:
- We are building a web-first mini CRM for Malaysian SMEs to manage WhatsApp leads.
- Primary outcome: improve on-time follow-up completion and lead conversion.
- v1 scope is strict: leads, pipeline stages, follow-up reminders, notes, BM/EN snippets, basic dashboard.
- Do not expand into full CRM/accounting/integrations unless directly tied to activation, retention, or paid conversion.
- Current GTM is low-budget founder-led outreach with paid pilot users in one niche.
- Prioritize shipping a pilotable MVP quickly with reliable core workflow and simple UX.
- Avoid overengineering and unnecessary abstractions.
---

---

## S) 14-Day Execution Checklist (Detailed)

## Day 1
- Finalize niche
- Confirm MVP field schema
- Set KPI event definitions

## Day 2
- Initialize project stack
- Set up auth + DB schema

## Day 3
- Build leads CRUD + stages

## Day 4
- Build follow-up due/overdue views

## Day 5
- Add notes + activity logging

## Day 6
- Add BM/EN template snippets

## Day 7
- Build dashboard + first polish

## Day 8
- Mobile responsiveness pass
- Add seed/demo data flow

## Day 9
- Add CSV import/export (basic)

## Day 10
- Deploy + smoke tests

## Day 11
- Onboard pilot user #1

## Day 12
- Onboard pilot users #2 and #3

## Day 13
- Collect structured feedback
- Fix top 3 usability issues

## Day 14
- Pricing conversation + convert to paid pilot

---

## T) Decision Log Template (Use Weekly)

For each major decision, log:
- Date
- Problem
- Options considered
- Chosen option
- Why chosen
- Expected impact
- Revisit date

This prevents context loss and repeated debates.

---

## U) Final Operating Principles

1. Ship for one niche first.
2. Measure behavior, not opinions.
3. Charge early.
4. Keep features tied to measurable outcomes.
5. Prefer clarity and reliability over “smart” complexity.
6. Optimize for user daily habit, not feature count.