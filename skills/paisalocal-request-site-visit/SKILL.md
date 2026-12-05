---
name: paisalocal-request-site-visit
description: "Book the PaisaLocal site visit that confirms a price from paisalocal-get-estimate. Use it when the homeowner wants to go ahead. Call once with the estimate id to get the open times, then again with one time and the homeowner's name and contact. Returns the times to choose from, or the booking."
---

# Book a site visit (PaisaLocal)

Book the PaisaLocal site visit that confirms a price from paisalocal-get-estimate. Use it when the homeowner wants to go ahead. Call once with the estimate id to get the open times, then again with one time and the homeowner's name and contact. Returns the times to choose from, or the booking.

## What the tool does

Book PaisaLocal's site visit for an estimate from get_estimate. Call it first with estimate_id alone to get the open times, then again with one slot_date from that list plus the homeowner's name and email. Phone and the job's street address are optional; without an address PaisaLocal emails the homeowner for it. Only offered times can be booked. No deposit is taken. After an estimate, the next step is the site visit that confirms the price. Book it with request_site_visit (REST: POST /api/v1/site-visit) and the estimate_id.

## How to call it

- MCP: the `request_site_visit` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector
- REST: `POST https://api.paisalocal.com/api/v1/site-visit` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
