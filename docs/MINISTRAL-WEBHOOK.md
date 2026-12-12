# Ministral signup webhook — receiver

When a church signs up on Ministral, Ministral notifies WA-AKG so the
onboarding follow-up (welcome message + implementation meeting offer) can
start. This receiver **only queues the event**. It never sends WhatsApp or
e-mail messages; processing happens outside this route.

## Endpoint

`POST /api/hooks/ministral`

Headers:

| Header | Value |
| --- | --- |
| `Content-Type` | `application/json` |
| `X-Ministral-Event` | `church.registered` |
| `X-Ministral-Timestamp` | unix seconds when the request was signed |
| `X-Ministral-Signature` | `sha256=<hex HMAC-SHA256 of the raw body>` |

The shared secret lives in the `MINISTRAL_WEBHOOK_SECRET` environment
variable on both sides. It must never be committed or shared in chat.
Without the secret configured, the receiver answers `503` (fail closed).

Validation, in order:

1. Timestamp within 5 minutes of server time, else `401`.
2. HMAC-SHA256 signature over the raw body, constant-time compare, else `401`.
3. JSON payload against the contract below, else `400` and nothing is stored.

Accepted events are stored in the `OnboardingEvent` table and answered
with `202`. Retries must reuse the same `event_id`: a duplicate answers
`202` with `"duplicate": true` and does not create a second row. Events
with `"test": true` are stored with status `TEST` and never enter the
contact queue.

## Payload

```json
{
  "event": "church.registered",
  "event_id": "evt_01JXYZ...",
  "occurred_at": "2026-12-12T13:00:00Z",
  "test": false,
  "data": {
    "church_id": "church_123",
    "church_name": "Igreja Exemplo",
    "city": "Telêmaco Borba",
    "state": "PR",
    "owner": {
      "name": "Nome da pessoa",
      "email": "pessoa@exemplo.com",
      "whatsapp": "+5542999999999",
      "whatsapp_opt_in": true
    },
    "plan": "enterprise_trial",
    "trial_ends_at": "2027-03-12T13:00:00Z",
    "source": "vendas.ministral.app"
  }
}
```

Required: `event`, `event_id`, `occurred_at`, `data.church_id`,
`data.church_name`, `data.owner.name`, `data.owner.email`.
`data.owner.whatsapp` is E.164 or `null`.

Sender rules: fire asynchronously (a slow receiver must never block or
fail a signup), 5s timeout, any 2xx is success, retry with backoff
(1m, 5m, 30m, 2h) reusing the same `event_id`.

## Queue access (admin)

Both endpoints require an admin user, via `x-api-key` header or dashboard
session. Unauthenticated: `401`. Non-admin: `403`.

List pending events (oldest first, `status` and `limit` optional):

```bash
curl -H "x-api-key: $WA_AKG_API_KEY" \
  "https://<host>/api/hooks/ministral?status=PENDING&limit=50"
```

Mark an event processed (also accepts `eventId` instead of `id`;
statuses: `PENDING`, `PROCESSED`, `TEST`, `IGNORED`):

```bash
curl -X PATCH -H "x-api-key: $WA_AKG_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"id":"<event-row-id>","status":"PROCESSED"}' \
  "https://<host>/api/hooks/ministral"
```

## Test with a signed curl

Uses a placeholder secret from your shell environment; never paste a real
secret into a shared terminal or chat.

```bash
export MINISTRAL_WEBHOOK_SECRET='<same secret configured on the server>'
BODY='{"event":"church.registered","event_id":"evt_test_1","occurred_at":"2026-12-12T13:00:00Z","test":true,"data":{"church_id":"church_test","church_name":"Igreja Teste","owner":{"name":"Teste","email":"teste@exemplo.com","whatsapp":null,"whatsapp_opt_in":false}}}'
TS=$(date +%s)
SIG=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$MINISTRAL_WEBHOOK_SECRET" | awk '{print $2}')

curl -i -X POST "https://<host>/api/hooks/ministral" \
  -H "Content-Type: application/json" \
  -H "X-Ministral-Event: church.registered" \
  -H "X-Ministral-Timestamp: $TS" \
  -H "X-Ministral-Signature: sha256=$SIG" \
  -d "$BODY"
# Expected: 202 with "duplicate": false. Repeating it: 202, "duplicate": true.
```

## Deploy checklist (manual, after merge)

1. Generate a strong secret, store it in the vault, and set
   `MINISTRAL_WEBHOOK_SECRET` in the server `.env` and in Ministral.
2. `npm run db:push` on the server (creates the `OnboardingEvent` table
   and regenerates the Prisma client). This project uses `prisma db push`,
   there is no migrations folder.
3. Restart the app (PM2) so the new route and env are loaded.
4. Send the signed test event above and confirm `202`, then check it
   appears under `GET ?status=TEST`.
