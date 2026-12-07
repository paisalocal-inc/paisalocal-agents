---
name: paisalocal-get-estimate
description: "Price an outdoor project in Dallas-Fort Worth from PaisaLocal's own price list: a concrete patio or driveway, a natural stone retaining wall, an outdoor kitchen, or stone edging. Use it when a homeowner asks what a job costs at their ZIP code. Returns the installed price line by line with a total in USD, an estimate id for booking the site visit, and a link to see the job drawn on a photo of their own yard."
---

# Get a price (PaisaLocal)

Price an outdoor project in Dallas-Fort Worth from PaisaLocal's own price list: a concrete patio or driveway, a natural stone retaining wall, an outdoor kitchen, or stone edging. Use it when a homeowner asks what a job costs at their ZIP code. Returns the installed price line by line with a total in USD, an estimate id for booking the site visit, and a link to see the job drawn on a photo of their own yard.

## What the tool does

Price an outdoor job in Dallas-Fort Worth, line by line, from PaisaLocal's own price list. Needs only the size and a zip or city: concrete length_ft and width_ft, a wall length_ft and height_ft, a kitchen length_ft. Stone, layout, appliances, countertop and finish are optional; what is left out is priced with our pick and listed in assumptions, with options to change it. Returns the installed price and an estimate_id. request_site_visit takes that id to book the visit that confirms the price.

## How to call it

- MCP: the `get_estimate` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-get-estimate
- REST: `POST https://api.paisalocal.com/api/v1/estimate` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-get-estimate
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
