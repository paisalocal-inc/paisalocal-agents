'use strict';

/**
 * @paisalocal/cli (command: paisalocal): a thin client for the PaisaLocal REST API (https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=cli).
 * No dependencies; Node 18+ (global fetch). Every price comes from the API: this file computes none.
 *
 *   paisalocal estimate --city Keller --sqft 400 --finish broom
 *   paisalocal contractors --city Keller --type concrete
 *
 * main(argv, opts) returns the exit code. opts (for tests and embedding): api (base URL), fetch, out, err,
 * extraHeaders (sent on every request).
 */

const pkg = require('../package.json');

const DEFAULT_API = 'https://api.paisalocal.com';
const TYPES = ['concrete', 'retaining-wall', 'outdoor-kitchen'];
const CONTRACTOR_TYPES = ['concrete', 'retaining-wall', 'outdoor-kitchen', 'curb-stone', 'french-drain'];

const HELP = `paisalocal ${pkg.version}: PaisaLocal prices for Dallas-Fort Worth outdoor projects

Usage:
  paisalocal estimate --city <city> | --zip <zip> [options]
  paisalocal contractors --city <city> | --zip <zip> [--type <type>]
  paisalocal help | version

contractors: the crew that builds the job there, with years in DFW, an installed price band
from PaisaLocal's price list, the next open site visit time and a booking link.
  --type <type>        concrete (default), retaining-wall, outdoor-kitchen, curb-stone or french-drain

estimate options:
  --type <type>        concrete (default), retaining-wall or outdoor-kitchen
  --sqft <n>           concrete area in square feet, priced as a square slab (400 -> 20 x 20 ft)
  --length <ft>        length in feet (outdoor kitchen: counter run, 8 to 20)
  --width <ft>         concrete width in feet (with --length, instead of --sqft)
  --height <ft>        retaining wall height in feet
  --finish <finish>    concrete finish: broom, salt, exposed or stamped
  --stone <name>       natural stone (retaining wall, outdoor kitchen)
  --layout <layout>    outdoor kitchen layout: linear, L or U

Common options:
  --sandbox            send X-Sandbox: true (nothing is saved, booked or sent)
  --json               print the API reply as JSON
  --api <url>          API base URL (default ${DEFAULT_API})

Dallas-Fort Worth only. Docs: https://www.paisalocal.com/developers?utm_source=agent&utm_medium=ai_assistant&utm_content=cli`;

const FLAGS = new Set(['sandbox', 'json', 'help']);

/** argv -> { command, opts } or { error }. --key value and --key=value; boolean flags take no value. */
function parseArgs(argv) {
  const [command, ...rest] = argv;
  const opts = {};
  for (let i = 0; i < rest.length; i += 1) {
    const a = rest[i];
    if (!a.startsWith('--')) return { error: `Unexpected argument: ${a}` };
    const eq = a.indexOf('=');
    const key = a.slice(2, eq === -1 ? undefined : eq);
    if (FLAGS.has(key)) { opts[key] = true; continue; }
    const value = eq === -1 ? rest[(i += 1)] : a.slice(eq + 1);
    if (value === undefined || value === '') return { error: `--${key} needs a value` };
    opts[key] = value;
  }
  return { command, opts };
}

const num = (opts, key) => {
  if (opts[key] === undefined) return undefined;
  const n = Number(opts[key]);
  if (!Number.isFinite(n) || n <= 0) throw new Error(`--${key} must be a positive number`);
  return n;
};

const location = (opts) => {
  if (opts.zip) return { zip: String(opts.zip) };
  if (opts.city) return { city: String(opts.city) };
  throw new Error('Send --city (a Dallas-Fort Worth city) or --zip (a 5-digit ZIP code)');
};

/** CLI options -> the POST /api/v1/estimate body. */
function estimateBody(opts) {
  const type = opts.type || 'concrete';
  if (!TYPES.includes(type)) throw new Error(`--type must be one of: ${TYPES.join(', ')}`);
  const body = { ...location(opts), project_type: type };
  const sqft = num(opts, 'sqft');
  let length = num(opts, 'length');
  let width = num(opts, 'width');
  if (sqft !== undefined) {
    if (type !== 'concrete') throw new Error('--sqft is for concrete; use --length for walls and kitchens');
    if (length !== undefined || width !== undefined) throw new Error('Send --sqft or --length and --width, not both');
    const side = Math.round(Math.sqrt(sqft) * 10) / 10;
    length = side;
    width = side;
  }
  if (length !== undefined) body.length_ft = length;
  if (width !== undefined) body.width_ft = width;
  const height = num(opts, 'height');
  if (height !== undefined) body.height_ft = height;
  for (const k of ['finish', 'stone', 'layout']) if (opts[k] !== undefined) body[k] = String(opts[k]);
  return body;
}

const money = (n) => `$${Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

function printEstimate(o, out) {
  const job = o.job || {};
  const where = o.location ? `${o.location.city || ''} ${o.location.zip || ''}`.trim() : job.zip;
  out(`${o.contractor && o.contractor.name ? o.contractor.name : 'PaisaLocal'} estimate${where ? `, ${where}` : ''}${o.sandbox ? ' (sandbox)' : ''}`);
  for (const l of o.lines || []) out(`  ${l.label}: ${money(l.amount)}`);
  out(`Total: ${money(o.totalCost)} ${o.currency || 'USD'}`);
  if (o.estimateId) out(`Estimate id: ${o.estimateId}`);
  if (o.continueUrl) out(`Continue: ${o.continueUrl}`);
}

// HIRE-1 (Dec 10 2026): one crew per block, every figure from the reply (the band is PaisaLocal's price list's, R18, never computed here).
function printContractors(o, out) {
  for (const c of o.contractors || []) {
    out(`${c.crewName || c.name || c.slug}${c.yearsInDfw ? `, ${c.yearsInDfw} years in DFW` : ''}`);
    if (c.priceBand) out(`  Installed price band${c.priceBand.label ? `, ${c.priceBand.label}` : ''}: ${money(c.priceBand.low)} to ${money(c.priceBand.high)}`);
    if (c.nextVisitSlot) out(`  Next site visit: ${c.nextVisitSlot.label}`);
    if (c.bookUrl) out(`  Book: ${c.bookUrl}`);
  }
  if (o.note) out(o.note);
  if (o.sandbox) out('(sandbox)');
}

async function call(ctx, method, path, body) {
  const headers = { Accept: 'application/json', 'User-Agent': `paisalocal-cli/${pkg.version}`, ...ctx.extraHeaders };
  if (ctx.sandbox) headers['X-Sandbox'] = 'true';
  if (body) headers['Content-Type'] = 'application/json';
  const res = await ctx.fetch(`${ctx.api}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  let json;
  try { json = await res.json(); } catch { json = null; }
  return { status: res.status, json };
}

async function main(argv, o = {}) {
  const out = o.out || ((s) => process.stdout.write(`${s}\n`));
  const err = o.err || ((s) => process.stderr.write(`${s}\n`));
  const parsed = parseArgs(argv);
  if (parsed.error) { err(parsed.error); err('Run paisalocal help'); return 2; }
  const { command, opts } = parsed;
  if (!command || command === 'help' || opts.help) { out(HELP); return command ? 0 : 2; }
  if (command === 'version' || command === '--version') { out(pkg.version); return 0; }

  const ctx = {
    api: String(opts.api || o.api || DEFAULT_API).replace(/\/+$/, ''),
    fetch: o.fetch || globalThis.fetch,
    extraHeaders: o.extraHeaders || {},
    sandbox: !!opts.sandbox,
  };
  if (typeof ctx.fetch !== 'function') { err('paisalocal needs Node 18 or newer (global fetch)'); return 1; }

  let req;
  try {
    if (command === 'estimate') {
      req = ['POST', '/api/v1/estimate', estimateBody(opts)];
    } else if (command === 'contractors') {
      const type = opts.type || 'concrete';
      if (!CONTRACTOR_TYPES.includes(type)) throw new Error(`--type must be one of: ${CONTRACTOR_TYPES.join(', ')}`);
      req = ['GET', `/api/v1/contractors?${new URLSearchParams({ ...location(opts), project_type: type })}`];
    } else {
      err(`Unknown command: ${command}`); err('Run paisalocal help'); return 2;
    }
  } catch (e) {
    err(e.message); return 2;
  }

  let r;
  try {
    r = await call(ctx, ...req);
  } catch (e) {
    err(`Could not reach ${ctx.api}: ${e.message}`); return 1;
  }

  if (opts.json) out(JSON.stringify(r.json, null, 2));
  if (r.status < 200 || r.status >= 300 || !r.json) {
    const j = r.json || {};
    if (!opts.json) err(`${r.status} ${j.code || 'error'}: ${j.message || 'no reply body'}`);
    return 1;
  }
  if (!opts.json) (command === 'estimate' ? printEstimate : printContractors)(r.json, out);
  return 0;
}

module.exports = { main, parseArgs, estimateBody, HELP, DEFAULT_API };
