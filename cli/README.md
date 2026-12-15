# @paisalocal/cli

Command line client for the PaisaLocal REST API. Price a concrete patio or driveway, a natural stone retaining wall or an outdoor kitchen in Dallas-Fort Worth, and see who builds it. Every price comes from the API: the CLI computes none.

Install it with Node 18 or newer (no dependencies):

```sh
npm install -g @paisalocal/cli
paisalocal estimate --city Keller --sqft 400 --finish broom
```

Or run it once without installing:

```sh
npx @paisalocal/cli estimate --city Keller --sqft 400 --finish broom
```

## Commands

```
paisalocal estimate --city <city> | --zip <zip> [options]
paisalocal contractors --city <city> | --zip <zip> [--type <type>]
paisalocal help | version
```

`contractors` lists the crew that builds the job there: years in DFW, an installed price band from PaisaLocal's price
list, the next open site visit time and a booking link. `--type` is concrete (default), retaining-wall, outdoor-kitchen,
curb-stone or french-drain.

estimate options:

- `--type` concrete (default), retaining-wall or outdoor-kitchen
- `--sqft` concrete area in square feet, priced as a square slab (400 is 20 x 20 ft)
- `--length`, `--width` length and width in feet (outdoor kitchen: counter run, 8 to 20)
- `--height` retaining wall height in feet
- `--finish` concrete finish: broom, salt, exposed or stamped
- `--stone` natural stone (retaining wall, outdoor kitchen)
- `--layout` outdoor kitchen layout: linear, L or U

Common options:

- `--sandbox` sends `X-Sandbox: true`: the call runs as usual, but nothing is saved, booked or sent
- `--json` prints the API reply as JSON
- `--api <url>` API base URL (default https://api.paisalocal.com)

## Exit codes

- `0` priced (or listed)
- `1` the API refused the request (the code and message are printed) or could not be reached
- `2` bad input, caught before any request

## Tests

```sh
npm test
```

The tests stub `fetch`, so they make no network calls.

Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=cli-readme

Source: https://github.com/paisalocal-inc/paisalocal-agents

## License

MIT, PAIsaLocal Inc.
