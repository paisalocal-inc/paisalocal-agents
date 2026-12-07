---
name: paisalocal-search-site
description: "Search paisalocal.com's public pages: city cost pages for concrete, retaining walls, outdoor kitchens and stone edging across Dallas-Fort Worth, stone pages, guides, blog posts and the developer docs. Use it to find the page that answers a question, or every page for one city or project type. Returns ranked pages with title, url, description, city, project type and the date each page last changed."
---

# Search the site (PaisaLocal)

Search paisalocal.com's public pages: city cost pages for concrete, retaining walls, outdoor kitchens and stone edging across Dallas-Fort Worth, stone pages, guides, blog posts and the developer docs. Use it to find the page that answers a question, or every page for one city or project type. Returns ranked pages with title, url, description, city, project type and the date each page last changed.

## What the tool does

Search paisalocal.com's public pages (Dallas-Fort Worth city cost pages, stone pages, guides, blog posts, developer docs) and return the best matches, each with title, url, description, city, project_type and dateModified. q is the search words. project_type (concrete, retaining-wall, outdoor-kitchen, curb-stone, french-drain) and city (a Dallas-Fort Worth city name) narrow the results. Send q, a filter, or both. Paginated with limit and offset. Read only.

## How to call it

- MCP: the `search_site` tool of PaisaLocal's MCP server at https://api.paisalocal.com/api/mcp (Streamable HTTP, no sign-in). A bare JSON-RPC 2.0 `tools/call` POST works with no initialize first. Connect guide: https://www.paisalocal.com/connector?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-search-site
- REST: `GET https://api.paisalocal.com/api/v1/search` (JSON in and out, no sign-in). Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=paisalocal-search-site
- The arguments and replies of both are in the OpenAPI spec: https://www.paisalocal.com/openapi.json

Dallas-Fort Worth only. The price is PaisaLocal's quote, confirmed at the site visit.
