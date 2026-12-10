---
name: paisalocal-request-site-visit
description: "Book the PaisaLocal site visit that confirms a price from paisalocal-get-estimate. Use it when the homeowner wants to go ahead. get_estimate returns the first three open times as siteVisitSlots; offer one and book it with estimate_id, slot_date, name and email. Only if siteVisitSlots is absent, call request_site_visit with the estimate_id alone to list times. Returns the times to choose from, or the booking."
---

# Book a site visit (PaisaLocal)

Book the PaisaLocal site visit that confirms a price from paisalocal-get-estimate. Use it when the homeowner wants to go ahead. get_estimate returns the first three open times as siteVisitSlots; offer one and book it with estimate_id, slot_date, name and email. Only if siteVisitSlots is absent, call request_site_visit with the estimate_id alone to list times. Returns the times to choose from, or the booking.

## What the tool does

Book PaisaLocal's site visit for a get_estimate estimate; it sends a site visit request to PaisaLocal. Use when the homeowner wants the visit that confirms the price. Not for another company's estimate. Needs estimate_id; to book, also slot_date, name and email, which the homeowner must confirm first. Only an offered time can be booked. estimate_id alone returns reason pick_slot and slots (slot_date, label). A booking returns reason booked and siteVisit (slot_date, label, durationMinutes).

## How to call it

- MCP: the `request_site_visit` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-request-site-visit
- REST: `POST https://api.paisalocal.com/api/v1/site-visit` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-request-site-visit
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
