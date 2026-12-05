---
name: paisalocal-get-estimate
description: "Price an outdoor project in Dallas-Fort Worth from PaisaLocal's own price list: a concrete patio or driveway, a natural stone retaining wall, an outdoor kitchen, or stone edging. Use it when a homeowner asks what a job costs at their ZIP code. Returns the installed price line by line with a total in USD, an estimate id for booking the site visit, and a link to see the job drawn on a photo of their own yard."
---

# Get a price (PaisaLocal)

Price an outdoor project in Dallas-Fort Worth from PaisaLocal's own price list: a concrete patio or driveway, a natural stone retaining wall, an outdoor kitchen, or stone edging. Use it when a homeowner asks what a job costs at their ZIP code. Returns the installed price line by line with a total in USD, an estimate id for booking the site visit, and a link to see the job drawn on a photo of their own yard.

## What the tool does

PaisaLocal's installed price for a job, line by line, from its own Dallas-Fort Worth price list (the same quote paisalocal.com gives). Concrete needs length_ft, width_ft and a finish; a retaining wall needs length_ft, height_ft and a natural stone (e.g. Lueders Buff Chopped, Oklahoma Brown Builders, Granbury Stone). An outdoor kitchen needs length_ft (the total counter run in linear feet: 8-20, an L needs 10+, a U 15+), layout (straight, L or U), a natural stone for the outside of the island, an appliance package and a countertop slab (ask the homeowner; never pick one for them). If the reply asks for a stone, appliance package or countertop choice, ask the homeowner using the choices it lists and call again with their pick. Never call once per option to compare prices. When the reply has stoneOptions, show the homeowner every stone as its name linked to its photoUrl, so they can see each one before choosing. After pricing, link stonePhotoUrl next to the stone name. Returns estimate_id for request_site_visit and seeItInYourYardUrl: a paisalocal.com link where the homeowner uploads a photo of their yard and sees this job drawn onto it, and seeItInYourYardHowTo: the steps on that page. A photo shared in this chat cannot reach these tools, so after giving the price, offer the link with those steps in your own words, and tell the homeowner the photo goes on that page, not into this chat. After an estimate, the next step is the site visit that confirms the price. Book it with request_site_visit (REST: POST /api/v1/site-visit) and the estimate_id.

## How to call it

- MCP: the `get_estimate` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector
- REST: `POST https://api.paisalocal.com/api/v1/estimate` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
