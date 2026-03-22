# ACCEPTANCE_TESTS.md

# ResponFlow Lite — Acceptance Test Script (Manual QA)

## Test Environment

- Browser: Chrome (latest), Edge (latest), Safari mobile (if available)
- Viewports:
  - Desktop: 1440x900
  - Mobile: 390x844 (or similar)
- Test accounts:
  - user_a@example.com
  - user_b@example.com (for access isolation tests)

---

## A) Authentication

### A-01 Signup/Login
Steps:
1. Open app
2. Create account / login
Expected:
- Account created/login successful
- Redirect to app dashboard
- Session persists on refresh

### A-02 Protected Route
Steps:
1. Logout
2. Try opening protected URL directly
Expected:
- Redirected to login
- No protected data visible

---

## B) Lead Management

### B-01 Create Lead
Steps:
1. Click “New Lead”
2. Fill required fields (name, phone, stage, follow-up date)
3. Save
Expected:
- Lead appears in list immediately
- Data persists after refresh

### B-02 Edit Lead
Steps:
1. Open existing lead
2. Change stage and follow-up date
3. Save
Expected:
- Updated values shown in list/detail
- Activity log records update event

### B-03 Delete Lead
Steps:
1. Delete a lead
Expected:
- Lead removed from list
- No broken references in UI

---

## C) Stage Workflow

### C-01 Stage Transition Rules
Steps:
1. Move lead New -> Contacted -> Follow-up
2. Move to Won
Expected:
- Transitions save correctly
- Won appears in terminal state views if defined

### C-02 Reopen from Terminal (if enabled)
Steps:
1. Try reopening Won/Lost lead
Expected:
- Behavior matches product rule (allowed or blocked)
- If blocked, user sees clear message

---

## D) Follow-up Queue

### D-01 Buckets Accuracy
Setup:
- Lead 1 follow-up yesterday
- Lead 2 follow-up today
- Lead 3 follow-up tomorrow
Steps:
1. Open follow-up queue
Expected:
- Lead 1 in Overdue
- Lead 2 in Due Today
- Lead 3 in Upcoming

### D-02 Complete Follow-up Action
Steps:
1. Mark overdue lead as followed up
2. Set next follow-up date
Expected:
- Lead moves out of overdue bucket
- Activity log updated
- KPI event tracked

---

## E) Notes & Activity

### E-01 Add Notes
Steps:
1. Open lead detail
2. Add note
Expected:
- Note appears in timeline with timestamp
- Note persists after refresh

### E-02 Activity Integrity
Steps:
1. Perform stage change + note add + follow-up date change
Expected:
- All events appear in order in activity timeline

---

## F) Message Templates (BM/EN)

### F-01 Create Template
Steps:
1. Add template in BM
2. Add template in EN
Expected:
- Both saved and listed with language tags

### F-02 Use Template
Steps:
1. Open lead detail
2. Copy a template
Expected:
- Template content copied and ready to paste externally
- No text corruption

---

## G) Dashboard

### G-01 Metric Accuracy
Setup:
- Known counts for overdue, due today, won/lost
Steps:
1. Open dashboard
Expected:
- Counts match test dataset

### G-02 Data Refresh
Steps:
1. Update lead stage/follow-up
2. Return to dashboard
Expected:
- Metrics reflect latest updates

---

## H) Security / Access Isolation

### H-01 Cross-User Data Isolation
Steps:
1. user_a creates leads
2. login as user_b
3. attempt to access user_a lead URLs/IDs
Expected:
- Access denied or not found
- No user_a data visible in user_b account

### H-02 API Ownership Enforcement
Steps:
1. Attempt direct API call with another user’s lead id
Expected:
- Request rejected (403/404)
- No data leakage

### H-03 Team workspace (P2)
Steps:
1. As owner: open Team, generate invite link; open link as second user (signed in), accept invite
2. Switch active workspace if user belongs to more than one
3. Confirm both users see the same leads; member cannot remove owner or create invites
Expected:
- Shared leads visible/editable per workspace membership
- Invite expires after 7 days; invalid token shows a clear message

---

## I) Responsive & UX

### I-01 Mobile Layout
Steps:
1. Open app on mobile viewport
2. Test navigation, lead list, follow-up queue, form dialogs
Expected:
- No overflow/cut-off controls
- Primary actions reachable without layout break

### I-02 Empty States
Steps:
1. Use fresh account with no leads
Expected:
- Clear empty-state guidance
- Obvious first action (create lead)

---

## N) WhatsApp (P2)

### N-01 Open in WhatsApp
Steps:
1. Open a lead with a typical Malaysian mobile (`01…` or `+60…`)
2. Use **Open in WhatsApp** on lead detail and from follow-up queue
Expected:
- New tab opens `wa.me` with a plausible `60…` number

### N-02 Cloud API webhook (staging)
Steps:
1. Set `WHATSAPP_VERIFY_TOKEN` and register webhook URL in Meta developer console
2. Complete verification; send a test webhook POST with valid signature (`WHATSAPP_APP_SECRET` set)
Expected:
- GET returns `hub.challenge`; POST returns `{ "received": true }`; 401 on bad signature

---

## M) Email digest (P2)

### M-01 Opt-in and content
Steps:
1. Open Billing → turn **on** daily digest
2. Run cron locally or in staging with valid `CRON_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_*`, `NEXT_PUBLIC_APP_URL`
3. Check inbox (or Resend dashboard)
Expected:
- Toggle persists after refresh
- Email lists overdue and due-today counts consistent with Follow-up queue for the same workspace/timezone

---

## J) Reliability Smoke Tests

### J-01 Refresh/Session
Steps:
1. Refresh repeatedly across pages
Expected:
- Session remains valid
- No random logouts/errors

### J-02 Basic Error Handling
Steps:
1. Submit invalid form (missing required fields)
Expected:
- Inline validation messages
- No app crash

---

## K) Launch Checklist Validation

Before pilot launch, verify:
- [ ] Privacy Policy page live
- [ ] Terms page live
- [ ] Support contact visible
- [ ] Core KPI visible in app/admin
- [ ] Backup policy documented
- [ ] Known limitations documented

---

## L) Pilot Acceptance Gate

Pilot-ready only if all pass:
- [ ] Auth, leads, follow-up queue, notes, templates, dashboard all functional
- [ ] Access isolation test passes
- [ ] Mobile UX acceptable for daily usage
- [ ] No critical blocker in top workflows
- [ ] At least one full lead journey test completed (New -> Won/Lost)