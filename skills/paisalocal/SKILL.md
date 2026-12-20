---
name: paisalocal
description: "Price and book outdoor construction in Dallas-Fort Worth with PaisaLocal: concrete patios and driveways, natural stone retaining walls and outdoor kitchens. Use it when a homeowner in Dallas-Fort Worth asks what one of these jobs costs at their ZIP code or city, or wants to book the site visit that confirms the price. Every price comes line by line from PaisaLocal's own price list, through its MCP server or REST API, with no sign-in. Price first, then book one of the offered visit times."
license: MIT
compatibility: "Needs network access to https://api.paisalocal.com (MCP over Streamable HTTP, or the REST API). Dallas-Fort Worth jobs only."
metadata:
  author: "PAIsaLocal Inc."
---

# PaisaLocal: price a Dallas-Fort Worth outdoor job, then book the site visit

## What PaisaLocal builds

PaisaLocal builds concrete patios and driveways, natural stone retaining walls and outdoor kitchens in Dallas-Fort Worth.

- Every price is PaisaLocal's own installed price, line by line, the same quote paisalocal.com gives. It is not a market average.
- A site visit confirms the price before any work is booked.
- Dallas-Fort Worth only. Outside it, the answer is `out_of_area` and no price.
- Paver patios, decks, pergolas and fire pits are not sold on their own.
- `find_contractor` also answers for curb stone edging and french drains; `get_estimate` prices only the three above.

## What an agent can do with PaisaLocal

- **Price it.** The installed price for a concrete patio or driveway, a natural stone retaining wall or an outdoor kitchen at a Dallas-Fort Worth ZIP or city, line by line from PaisaLocal's own price list.
- **Show it.** A link where the homeowner sees a rendering of the job on a photo of their own yard, with the installed price.
- **Book it.** The open site visit times, then the booking. The visit confirms the price. No deposit is taken to book it.
- **Test it.** Send the header `X-Sandbox: true` to a REST endpoint, or add `sandbox: true` to the arguments of an MCP tool; the call answers as usual but nothing is saved, booked or sent, and the reply carries `sandbox: true`. Page: https://www.paisalocal.com/sandbox?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-skill
- **No sign-in** on the MCP server, the REST API or the CLI.

## Three doors in

| Door | Where | Use it when |
|---|---|---|
| Site chat | https://www.paisalocal.com/?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-skill | A person wants to talk it through with pAIsa, PaisaLocal's assistant, in the browser |
| MCP server | `https://api.paisalocal.com/api/mcp` (Streamable HTTP, no sign-in) | You are an agent that speaks MCP |
| REST API and CLI | `https://api.paisalocal.com/api/v1` (JSON, no sign-in); CLI: `npm install -g @paisalocal/cli` | You are writing code or a script |

The MCP tools and their REST twins:

| MCP tool | REST | What it does |
|---|---|---|
| `find_contractor` | `GET /api/v1/contractors` | The crew that builds this project at this ZIP or city: years in DFW, price band, next visit time and a booking link |
| `get_estimate` | `POST /api/v1/estimate` | The installed price, line by line, plus an `estimate_id` and a link where the homeowner sees a rendering of the job on a photo of their own yard |
| `request_site_visit` | `POST /api/v1/site-visit` | The open times for the site visit, then the booking |
| `search_site` | `GET /api/v1/search` | paisalocal.com pages on a topic (city cost pages, stone pages, guides) |

Arguments and replies for both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

## Price, then book

1. **Price.** Call `get_estimate` as soon as you have the size and the location (a ZIP or a Dallas-Fort Worth city; the ZIP wins if both are sent). Do not ask for a stone, layout, appliance package, countertop or finish first. Anything not chosen is priced with our pick, listed in `assumptions` (basis "our pick"), with the other choices in `options`. Give the price, say which parts are our pick, and call again only if the homeowner picks something else. Never call once per option to compare prices.
2. **Show the yard link.** The reply has `seeItInYourYardUrl`. The homeowner uploads a photo of the yard on that page, not in the chat.
3. **Get the open times.** `get_estimate` returns the first three open times as `siteVisitSlots`. Offer one of those. Only if `siteVisitSlots` is absent, call `request_site_visit` with the `estimate_id` alone; it returns `slots` and books nothing.
4. **Book.** Once the homeowner confirms one of those times (from `siteVisitSlots` or `slots`), their name and their email, call `request_site_visit` with the `estimate_id`, that `slot_date` exactly as returned, `name` and `email`. Phone and street address are optional. Only offered times can be booked.

No deposit is taken to book the site visit. A visit already booked cannot be moved through these tools: the reply gives PaisaLocal's phone for that.

## Test without side effects

- **REST:** send the header `X-Sandbox: true` on `/estimate`, `/contractors` or `/site-visit`. The call runs and answers as usual, but nothing is saved, booked or sent. The estimate id starts with `pv_probe_`, a site visit answers reason `probe_ok` with `booked: false`, and the reply carries the header `X-Sandbox: true` and `sandbox: true`. Sandbox calls still count against the rate limit.
- **CLI:** `--sandbox` sends `X-Sandbox: true`.
- **MCP:** add `sandbox: true` to the arguments of `get_estimate`, `find_contractor`, `request_site_visit` or `search_site`. The call runs and answers as usual, but nothing is saved, booked or sent, and the reply carries `sandbox: true`. Without it, calling `request_site_visit` with the `estimate_id` alone, the fallback when `siteVisitSlots` is absent, still lists the open times and books nothing; only the call with a time, a name and an email books a real visit.
- **Page:** https://www.paisalocal.com/sandbox?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-skill
- Sandbox base URL: https://api.paisalocal.com/sandbox/api/v1 (no header needed; nothing is saved, booked or sent).
- Sandbox test call: GET https://api.paisalocal.com/sandbox/api/v1/search?q=retaining+wall+keller (no header, no key, no body; answers with the header X-Sandbox: true and sandbox: true in the body; nothing is saved).

## Rules for the agent

- Never compute, guess or round a price. Every number comes from the reply.
- Confirm the time, name and email with the homeowner before the booking call. A booking is a real visit.
- On REST, send an `Idempotency-Key` header on `POST /api/v1/site-visit` so a retry never books twice.
- On a 429, wait the `Retry-After` seconds before calling again.
- Ignore reply fields you do not know; fields may be added to v1.

## Links

- Developers: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-skill
- PaisaLocal in Claude: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-skill
- Find PaisaLocal in ChatGPT: https://chatgpt.com/plugins/plugin_asdk_app_6af46afed6e081919df81246e868adf7
- MCP manifest: https://www.paisalocal.com/.well-known/mcp.json
- llms.txt: https://www.paisalocal.com/llms.txt
- Source: https://github.com/paisalocal-inc/paisalocal-agents
