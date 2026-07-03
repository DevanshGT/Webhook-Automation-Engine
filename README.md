# Webhook Automation Engine

### Prerequisites
- Docker + Docker Compose installed
- Node.js 18+ (for local dev only)

### Option A — Docker (recommended for review)

```bash
git clone <your-repo-url>
cd webhook-engine
cp .env.example .env
docker-compose up --build
```

App is live at **http://localhost:3000**  
UI is at **http://localhost:3000/index.html**

**Use Below Docker cmd to empty MongoDB & Reddis data while testing**
- docker-compose down -v                    # -v deletes the mongo_data volume
- docker-compose up mongodb redis -d        # Run after deleting

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `MONGODB_URI` | `mongodb://localhost:27017/webhook-engine` | MongoDB connection string |
| `REDIS_HOST` | `localhost` | Redis host |
| `REDIS_PORT` | `6379` | Redis port |
| `WEBHOOK_SECRET` | `supersecret123` | HMAC secret for signature verification |
| `PORT` | `3000` | HTTP port |

---

## How to Test — Step by Step

### Step 1: Create a tenant rule

### Step 2: Send a webhook

### Step 3: Verify deduplication (send same webhook again)

Expected response: `{"status":"accepted","note":"duplicate — already processed"}`  
No second job run is created. Check the UI — still only one entry.

### Step 4: Trigger a failure

Watch BullMQ retry 3 times (exponential backoff), then mark as failed in the UI.

### Step 5: Replay a failed job

### Step 6: Simulate worker crash

In `automation.processor.ts`, temporarily add a sleep:

```typescript
// Add this at the top of handleProcessEvent:
await new Promise(r => setTimeout(r, 15000)); // 15s window to kill
```

Send a webhook, immediately kill the process (`Ctrl+C`).  
Restart (`npm run start:dev`). BullMQ recovers the stalled job automatically.

## Data Model

### Why three separate collections?

**WebhookEvent** — immutable inbound record.  
This is the deduplication anchor. The compound unique index on `(tenantId, source, externalEventId)` is enforced at the database layer. Application code cannot accidentally bypass it. Status tracks lifecycle: `pending → queued → processed | failed`.

**Rule** — tenant-owned automation configuration.  
Intentionally decoupled from events. A rule can be added/modified/disabled without touching event history. Conditions use dot-notation field paths for flexible payload inspection. Actions are typed and config-driven so adding new action types requires zero schema changes.

**JobRun** — mutable execution record.  
Separated from WebhookEvent so replays don't mutate the original inbound record. One JobRun per rule-match per event. Stores individual action results (even partial — if action 1 succeeds and action 2 fails, that's recorded before the throw). This is the primary source of truth for the UI's visibility layer.

---

## Queue Design

### What a job looks like

```json
{
  "name": "process-event",
  "data": { "eventId": "64abc..." },
  "opts": {
    "jobId": "alpha-company-shopify-ORDER-001",
    "attempts": 3,
    "backoff": { "type": "exponential", "delay": 2000 }
  }
}
```

`jobId` is deterministic and includes `(tenantId, source, externalEventId)`. BullMQ will reject a duplicate `add()` call with the same jobId while the job is still active/waiting — second layer of dedup after the Mongo unique index.

### Failure and retry flow

1. Worker throws → BullMQ catches it
2. If `attemptsMade < attempts`, BullMQ waits `delay * 2^attempt` ms (exponential backoff) then re-queues
3. After all attempts exhausted, job moves to `failed` state (persisted in Redis)
4. JobRun in MongoDB is set to `failed` with `lastError`
5. UI shows the failed run with a Replay button

### Crash recovery

BullMQ uses a distributed lock on each job. If the worker process dies, after `lockDuration` (30 seconds default) BullMQ marks the job as "stalled" and moves it back to the waiting queue. Our idempotency guard in `processEvent()` checks `event.status === 'processed'` before doing any work — so if the worker was killed after writing some action results but before marking the event processed, the re-run safely skips already-done work at the event level (though per-action idempotency would require action-side dedup in a production system — noted gap).

---

## Scaling Analysis

### The stated load
500,000 orders/day × 3 webhooks = 1,500,000 webhook events/day ≈ **17 events/second** average. With 10x flash sale spikes: **170 events/second** peak.

This is actually modest for a well-configured NestJS + Redis setup. The interesting question is *where* this specific architecture breaks under that load — and in what order.

### Bottleneck 1 — MongoDB write contention on the unique index (breaks first)

The dedup index `(tenantId, source, externalEventId)` is a compound unique index. Under burst inserts, MongoDB must acquire a write lock on this index for each insert. Lots of simultaneous writes can create contention around that index.

**Fix**
1. Ensure the index fits in RAM. At 170 events/s, this grows fast.
2. Move dedup upstream: use Redis `SETNX tenantId:source:eventId 1 EX 86400` *before* the Mongo insert. Redis handles this at ~100k ops/sec. Mongo only sees non-duplicate inserts.
3. If Mongo still bottlenecks: shard on `tenantId` so this enterprise tenant's writes go to their own shard.

### Bottleneck 2 — Single BullMQ worker process (breaks second)

By default our processor runs with `concurrency: 1` (one job at a time per process). At 170 events/second with 200-300ms processing time per event, the queue backs up in ~30 seconds.

**Fix**
1. Increase `concurrency` on the `@Processor` — set to 10-20. This is free and immediate.
2. Run multiple worker *processes* (horizontal scaling). BullMQ workers coordinate via Redis — just run more `npm run start:worker` instances. Each grabs jobs from the same Redis queue.
3. If one enterprise tenant is starving others: create a separate high-throughput queue for them (`automation:enterprise`). Route based on tenant tier at ingestion. Prevents noisy-neighbor at the queue level.

### Bottleneck 3 — Downstream action APIs rate-limiting you (breaks third)

At 1.5M events/day, if every event triggers a Slack notification and a CRM update, you'll hit third-party rate limits. This manifests as action failures that retry immediately — making the rate limit problem worse.

**Fix:**
BullMQ has a built-in `limiter` config per queue:
```typescript
BullModule.registerQueue({
  name: 'crm-actions',
  limiter: { max: 50, duration: 1000 } // 50 CRM calls/second
})
```
Split action types into separate queues, each with appropriate rate limits.