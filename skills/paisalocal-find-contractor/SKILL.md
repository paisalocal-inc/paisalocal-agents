---
name: paisalocal-find-contractor
description: "Check whether PaisaLocal builds a type of outdoor project (retaining wall, outdoor kitchen, concrete patio or driveway, curb stone edging, french drains) at a ZIP code in Dallas-Fort Worth. Use it before pricing when the location or the project type is in doubt. Returns who builds it there and a link to start an estimate. find_contractor answers for curb stone edging and french drains; get_estimate prices concrete, retaining walls and outdoor kitchens only."
---

# Find a contractor (PaisaLocal)

Check whether PaisaLocal builds a type of outdoor project (retaining wall, outdoor kitchen, concrete patio or driveway, curb stone edging, french drains) at a ZIP code in Dallas-Fort Worth. Use it before pricing when the location or the project type is in doubt. Returns who builds it there and a link to start an estimate. find_contractor answers for curb stone edging and french drains; get_estimate prices concrete, retaining walls and outdoor kitchens only.

## What the tool does

Check whether PaisaLocal builds this type of outdoor project at this ZIP code or city (Dallas-Fort Worth only). Use when a homeowner asks whether PaisaLocal works in their area or builds a given project. Not for prices (get_estimate gives those) or places outside Dallas-Fort Worth. project_type: retaining-wall, outdoor-kitchen, concrete (patio/driveway), curb-stone (edging) or french-drain. Read only.

## How to call it

- MCP: the `find_contractor` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-find-contractor
- REST: `GET https://api.paisalocal.com/api/v1/contractors` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-find-contractor
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
