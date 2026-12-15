---
name: paisalocal-find-contractor
description: "Find the Dallas-Fort Worth crew that builds an outdoor project (concrete patio or driveway, natural stone retaining wall, outdoor kitchen, curb stone edging, french drains) at a ZIP code or city. Use it when the homeowner asks who should build it. Returns each crew's name, trades, cities, years in DFW, an installed price band from PaisaLocal's price list, the next open site visit time and a booking link. One crew per booking, no shared lead. find_contractor answers for curb stone edging and french drains; get_estimate prices concrete, retaining walls and outdoor kitchens only."
---

# Find a crew (PaisaLocal)

Find the Dallas-Fort Worth crew that builds an outdoor project (concrete patio or driveway, natural stone retaining wall, outdoor kitchen, curb stone edging, french drains) at a ZIP code or city. Use it when the homeowner asks who should build it. Returns each crew's name, trades, cities, years in DFW, an installed price band from PaisaLocal's price list, the next open site visit time and a booking link. One crew per booking, no shared lead. find_contractor answers for curb stone edging and french drains; get_estimate prices concrete, retaining walls and outdoor kitchens only.

## What the tool does

Find a Dallas-Fort Worth crew for a concrete patio or driveway, natural stone retaining wall or outdoor kitchen at a ZIP or city. Returns each crew's name, years in DFW, installed price band from PaisaLocal's price list, next open site-visit slot and a booking link. One crew per booking, no shared lead. Use when the homeowner asks who should build it. Read only. Not for places outside Dallas-Fort Worth.

## How to call it

- MCP: the `find_contractor` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-find-contractor
- REST: `GET https://api.paisalocal.com/api/v1/contractors` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-find-contractor
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
