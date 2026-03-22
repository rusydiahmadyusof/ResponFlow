# WhatsApp integrations (F-103)

ResponFlow stays **web-first**; this ticket adds (1) **click-to-chat** via `wa.me` for Malaysian-style numbers and (2) a **Meta WhatsApp Cloud API webhook** endpoint for pilot/Ops to attach the Cloud API without building full inbound automation yet.

## 1) Open chat from the app (`wa.me`)

- **Lead detail** and **Follow-up queue** show **Open in WhatsApp** when a phone number can be normalised.
- Normalisation (see `lib/whatsapp/wa-me-url.ts`): strips non-digits; leading `0` → `60…`; otherwise prefixes `60` if missing. Tuned for **Malaysia**; other countries may need a different rule later.

## 2) Webhook URL (Meta developers)

**Callback URL:** `https://<your-deployment>/api/webhooks/whatsapp`

**Verify token:** any shared secret you choose — set as `WHATSAPP_VERIFY_TOKEN` in the hosting environment (must match Meta’s “Verify token” field).

**Subscribe to fields:** at minimum `messages` (and others as needed for future work).

### Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `WHATSAPP_VERIFY_TOKEN` | Yes for GET verify | Meta subscription handshake |
| `WHATSAPP_APP_SECRET` | Recommended for POST | `X-Hub-Signature-256` validation |
| `WHATSAPP_PHONE_NUMBER_ID` | For future send API | Documented for next steps (not read by stub route) |

If `WHATSAPP_APP_SECRET` is **unset**, POST requests are **accepted without** signature checks (development only). **Set the secret in production.**

### Local testing

```bash
# Verify handshake (replace token and host)
curl "http://localhost:3000/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=YOUR_TOKEN&hub.challenge=test123"
# Expect plain-text body: test123
```

## 3) Explicit non-goals (per PRD / addendum)

- No automatic **sending** of template messages from this repo yet.
- No automatic **lead creation** from inbound webhooks yet (POST returns `200` and `{ received: true }` so Meta does not retry; extend later with service role + idempotency).

## 4) Support channel

For **human** support via WhatsApp, use a normal business number and link it from marketing/site — separate from this API surface.
