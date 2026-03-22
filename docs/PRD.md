# PRD: Web-First Mini CRM for Malaysian SMEs (WhatsApp Lead Follow-up)

## 1) Product Summary

Build a **web-first mini CRM** that helps Malaysian small businesses stop losing sales from messy WhatsApp lead handling.

The product focuses on one core outcome:

- **Ensure every lead gets followed up on time until closed (Won/Lost).**

This is not a full CRM suite. It is a focused workflow tool for high-friction lead follow-up.

---

## 2) Why This Product (Context from Discovery)

### Market context (Malaysia)
- Many SMEs run enquiries and sales through WhatsApp.
- Leads often get lost due to unstructured chats, manual tracking, and delayed follow-up.
- Existing broad tools can feel too complex, too expensive, or not localized enough for micro/small teams.

### Business goal
- Launch quickly with low budget.
- Validate willingness to pay early.
- Get first paying customers through direct outreach, not paid ads.

---

## 3) Target Users

## Primary users
- Malaysian micro/SME owners and small teams that rely on WhatsApp enquiries.
- Early suggested niches (start with one):
  - Tuition centers
  - Wedding vendors
  - Service contractors
  - Home food sellers

## User profile
- Mobile-heavy behavior, but can use browser.
- Needs simple workflow, not enterprise CRM complexity.
- Needs BM/English-friendly experience.

---

## 4) Problem Statement

Users currently manage leads via:
- WhatsApp chats
- memory/manual notes
- spreadsheets (if any)

This causes:
- missed follow-ups
- poor visibility on lead status
- inconsistent closing process
- lost revenue

---

## 5) Product Vision

A lightweight web app where users can:
1. capture and organize leads,
2. assign clear pipeline stages,
3. set follow-up dates,
4. view daily overdue tasks,
5. close leads with simple outcome tracking.

---

## 6) Product Strategy

## Build approach
- **Web-first** (responsive, mobile-friendly), because:
  - lower cost
  - faster shipping
  - easier updates
  - no app-store approval delay

## Mobile strategy
- Consider native/wrapper later only after:
  - paying users are active
  - push/background/mobile-native needs are proven

---

## 7) Scope Options Discussed

### Option A (Recommended): Lead Follow-up CRM
- Track leads through stages + reminders.
- Best speed-to-value for MVP.

### Option B: Quote + Acceptance Tracker
- Adds quote link + view/accept status.

### Option C: Payment Overdue Assistant
- Focuses on invoice/payment milestone follow-up.

**Decision:** Start with **Option A**, then add quote/payment elements in phase 2.

---

## 8) MVP Scope (Pilot-Ready)

## Core features (must-have)
1. Authentication (simple)
2. Lead management (create/read/update/delete)
3. Pipeline stages:
   - New
   - Contacted
   - Follow-up
   - Won
   - Lost
4. Follow-up date per lead
5. Reminder views:
   - Due today
   - Overdue
   - Upcoming
6. Lead notes/history timeline
7. Message templates/snippets (BM/English)
8. Basic dashboard:
   - leads due today
   - overdue count
   - won/lost counts

## Out of scope for MVP
- Deep WhatsApp API integration
- Complex automations/workflows
- Advanced analytics
- Full accounting/invoicing suite
- Native mobile app

---

## 9) Phase Plan

## Phase 0: Validation (Week 1)
- Pick one niche.
- Talk to 10 prospects.
- Confirm top 3 recurring pains.
- Secure 3 pilot users (discounted if needed).

## Phase 1: MVP Build (Weeks 2–3)
- Build and deploy core features.
- Onboard 3–5 pilot users.

## Phase 2: Monetization Layer (Weeks 4–5)
- Plan limits / lightweight billing.
- CSV import/export.
- Team member support (basic).
- Optional quote/payment status fields.

## Phase 3: Retention & Hardening (Weeks 6–8)
- Reminder quality improvements.
- Better onboarding.
- Reliability/performance/bug fixes.
- Usage and conversion trend reporting.

---

## 10) 1–2 Day Build Reality Check

## Can be done in 1–2 days (MVP skeleton)
- auth
- lead pipeline
- reminder views
- notes
- simple dashboard
- responsive UI
- deploy

## Not fully production-ready in 1–2 days
- polished onboarding
- complete billing/paywall
- robust notification infrastructure
- deep integrations
- full test/security hardening

**Conclusion:** 1–2 days is feasible for a **pilotable MVP**, not full product maturity.

---

## 11) Non-Functional Requirements

- Mobile-responsive web UI.
- Fast page load for day-to-day use.
- Simple, low-friction UX (avoid CRM complexity).
- Data safety basics (auth + row ownership + backups).
- Clean bilingual labels (BM/English support baseline).

---

## 12) Success Metrics (MVP)

## Product KPI
- **Follow-up completion rate on time** (primary KPI)

## Supporting metrics
- Daily active users (pilot teams)
- Leads moved to Won
- Overdue follow-ups trend
- 7-day and 30-day retention (pilot cohort)

## Business validation metrics
- Number of pilot users onboarded
- Number converted to paid
- Time from first signup to first “Won” lead recorded

---

## 13) Pricing Direction (Early)

Early pricing tests:
- Starter: RM29–RM49/month
- Higher tier later for team features/automation

Validation principle:
- Charge early, even small amount, to prove willingness to pay.

---

## 14) Risks / What Can Set Us Back

1. **Overbuilding before validation**
   - Mitigation: get paid pilots early

2. **Scope creep into full CRM/accounting**
   - Mitigation: keep one core job-to-be-done

3. **Too generic positioning**
   - Mitigation: niche-first GTM and messaging

4. **Complex integrations too early**
   - Mitigation: manual/semi-manual first release

5. **Weak onboarding**
   - Mitigation: demo data + first-value in <5 minutes

6. **No measurable ROI shown to users**
   - Mitigation: dashboard focuses on follow-up and conversion outcomes

---

## 15) Go-To-Market (Low Budget)

- Founder-led outreach to niche businesses (WhatsApp/IG/FB Pages).
- Offer limited pilot slots.
- Onboard users manually, collect testimonials/case data.
- Use referral incentive (e.g., 1 free month per successful referral).
- Avoid paid ads until conversion and retention are proven.

---

## 16) Suggested Tech Stack (Budget-Friendly)

- Frontend: Next.js
- Backend/Auth/DB: Supabase
- Hosting: Vercel
- Scheduled reminders: cron/job runner + email provider
- Analytics: basic in-app metrics first

---

## 17) MVP User Journey (End-to-End)

1. User signs up/logs in.
2. Adds first lead (name, contact, source, note).
3. Sets stage + next follow-up date.
4. Sees reminders in “Due today/Overdue”.
5. Uses BM/EN message template to follow up.
6. Updates stage until Won/Lost.
7. Tracks daily progress in dashboard.

---

## 18) Immediate Next Steps (Execution)

1. Choose first niche.
2. Finalize MVP fields and stage names.
3. Build DB schema and core UI.
4. Deploy and pilot with 3 users.
5. Track KPI and collect feedback weekly.
6. Add only features tied to conversion/retention.

---

## 19) One-Sentence Product Positioning

“A simple Malaysian web CRM that helps small businesses follow up every WhatsApp lead on time and close more deals.”