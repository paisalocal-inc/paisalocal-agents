# AGENTS.md

Instructions for an AI coding agent working with this repository or the PaisaLocal API.

## This repository

- It is a generated mirror. Every file is regenerated from PaisaLocal's own sources by a sync script, so a change made here is overwritten. Report problems as an issue instead of editing generated files.
- `openapi.json`, `.well-known/mcp.json`, `.well-known/agent.json` and `skills/` are copies of what www.paisalocal.com serves. Treat the live URLs as the truth if they ever differ.
- `cli/` is the source of `@paisalocal/cli` on npm. Its tests stub `fetch` and make no network calls: `cd cli && npm test`.

## Using the API

- Base URL `https://api.paisalocal.com/api/v1`, JSON in and out, no sign-in. MCP: `https://api.paisalocal.com/api/mcp` (Streamable HTTP).
- Dallas-Fort Worth only. Outside it the answer is a 422 with code `out_of_area` and no price.
- Never compute or guess a price. Every number comes from the API reply.

### Sandbox first

Send `X-Sandbox: true` on any of the four endpoints while you build and test. The call runs and answers as usual, but nothing is saved, booked or sent: the estimateId starts with `pv_probe_`, and a site visit answers reason `probe_ok` with `booked: false`. The reply carries the header `X-Sandbox: true` and a top-level `sandbox: true`. Sandbox calls still count against the rate limit. Drop the header only when a real homeowner wants a real estimate or booking.

Over MCP, add `sandbox: true` to the arguments of `get_estimate`, `find_contractor`, `request_site_visit` or `search_site`. The call runs and answers as usual, nothing is saved, booked or sent, and the reply carries `sandbox: true`. How to reach the sandbox both ways: https://www.paisalocal.com/sandbox?utm_source=agent&utm_medium=ai_assistant&utm_content=AGENTS.md

### Site visits: always send an Idempotency-Key

`POST /api/v1/site-visit` books a real visit. Call it first with `estimate_id` alone to get the open times, then again with one `slot_date` from that list plus the homeowner's name and email. Confirm with the homeowner before booking.

Send an `Idempotency-Key` header (any unique string, up to 255 characters, e.g. a UUID) so a retry is safe: for 24 hours the same key with the same body returns the first answer again (`Idempotent-Replayed: true`) and books nothing twice; the same key with a different body is a 422 (`idempotency_key_reused`), and a retry while the first call is still running is a 409 (`idempotency_in_progress`). Only successful answers are kept: after a refusal, the same key runs again.

### Rate limits

20 requests per 5 minutes per caller, across the four endpoints. Every reply carries `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` (seconds until the window resets). Past the limit the answer is a 429 with code `rate_limited` and a `Retry-After` header in seconds: wait that long before retrying. Booking attempts are also limited per estimate.

### Versioning and deprecation

The version is in the path (`/api/v1`) and in the `API-Version` header on every reply (value `v1`; `X-API-Version` carries the same value). Fields may be added to v1 replies, so ignore fields you do not know.

The API is versioned under /api/v1. Breaking changes ship under a new version. The previous version keeps working for at least 90 days after the new one is announced, and during that window replies carry Deprecation and Sunset headers and /developers lists the date.

### Errors

Every refusal has the same JSON shape: `error` (the HTTP status text), `code` (a stable machine-readable reason) and `message` (what to do next). An estimate is refused only for a missing size, a missing location (send `zip` or a Dallas-Fort Worth `city`; the ZIP wins if both) or a location outside Dallas-Fort Worth. A stone, layout, appliance package, countertop or finish left out is not an error: it is priced with our pick, listed in `assumptions` (basis "our pick"), with `options` (photo URLs for stones, slabs and finishes). Call once more only if the homeowner picks something else. Never call once per option to compare prices.

More: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=AGENTS.md
