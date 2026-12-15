'use strict';

// paisalocal-cli unit tests: node --test (no dependencies, no network; fetch is stubbed).
const test = require('node:test');
const assert = require('node:assert');
const { main, estimateBody, parseArgs } = require('../lib/cli');

function run(argv, reply = { status: 200, body: {} }) {
  const calls = [];
  const lines = [];
  const errs = [];
  const fetch = async (url, init) => {
    calls.push({ url, ...init, body: init.body ? JSON.parse(init.body) : undefined });
    return { status: reply.status, json: async () => reply.body };
  };
  return main(argv, { fetch, out: (s) => lines.push(s), err: (s) => errs.push(s) }).then((code) => ({ code, calls, lines, errs }));
}

const PRICED = {
  contractor: { name: 'PaisaLocal' }, totalCost: 3240, currency: 'USD', estimateId: 'mcp_x',
  lines: [{ label: 'Installed concrete', amount: 3040 }, { label: 'Permits', amount: 200 }],
  location: { city: 'Keller', zip: '76248' },
};

test('estimate --city Keller --sqft 400 --finish broom posts a 20 x 20 broom concrete job', async () => {
  const r = await run(['estimate', '--city', 'Keller', '--sqft', '400', '--finish', 'broom'], { status: 200, body: PRICED });
  assert.strictEqual(r.code, 0);
  assert.strictEqual(r.calls.length, 1);
  assert.strictEqual(r.calls[0].url, 'https://api.paisalocal.com/api/v1/estimate');
  assert.strictEqual(r.calls[0].method, 'POST');
  assert.deepStrictEqual(r.calls[0].body, { city: 'Keller', project_type: 'concrete', length_ft: 20, width_ft: 20, finish: 'broom' });
  assert.strictEqual(r.calls[0].headers['X-Sandbox'], undefined);
  assert.ok(r.lines.includes('Total: $3,240 USD'));
});

test('--sandbox sends X-Sandbox: true; --json prints the reply', async () => {
  const r = await run(['estimate', '--zip', '76248', '--sqft=400', '--finish=broom', '--sandbox', '--json'], { status: 200, body: { ...PRICED, sandbox: true } });
  assert.strictEqual(r.code, 0);
  assert.strictEqual(r.calls[0].headers['X-Sandbox'], 'true');
  assert.strictEqual(JSON.parse(r.lines.join('\n')).sandbox, true);
});

test('an API refusal exits 1 with the code and message; nothing is priced locally', async () => {
  const r = await run(['estimate', '--city', 'Austin', '--sqft', '400', '--finish', 'broom'],
    { status: 422, body: { error: 'Unprocessable Entity', code: 'out_of_area', message: 'Dallas-Fort Worth only.' } });
  assert.strictEqual(r.code, 1);
  assert.match(r.errs[0], /^422 out_of_area: Dallas-Fort Worth only\.$/);
});

test('bad input exits 2 before any request', async () => {
  for (const argv of [['estimate', '--sqft', '400'], ['estimate', '--city', 'Keller', '--sqft', 'x'], ['estimate', '--city', 'Keller', '--type', 'deck'], ['bogus'], ['estimate', '--city']]) {
    const r = await run(argv);
    assert.strictEqual(r.code, 2, argv.join(' '));
    assert.strictEqual(r.calls.length, 0);
  }
});

test('--sqft is concrete only and excludes --length/--width', () => {
  assert.throws(() => estimateBody({ city: 'Keller', type: 'retaining-wall', sqft: '100' }), /concrete/);
  assert.throws(() => estimateBody({ city: 'Keller', sqft: '400', length: '20' }), /not both/);
  assert.deepStrictEqual(estimateBody({ city: 'Keller', length: '30', width: '12', finish: 'stamped' }),
    { city: 'Keller', project_type: 'concrete', length_ft: 30, width_ft: 12, finish: 'stamped' });
});

test('contractors builds the GET query', async () => {
  const r = await run(['contractors', '--city', 'Keller'], { status: 200, body: { contractors: [{ name: 'PaisaLocal' }] } });
  assert.strictEqual(r.code, 0);
  assert.strictEqual(r.calls[0].url, 'https://api.paisalocal.com/api/v1/contractors?city=Keller&project_type=concrete');
  assert.deepStrictEqual(r.lines, ['PaisaLocal']);
});

test('contractors prints each crew from the reply: years, the price list band, next visit, booking link (HIRE-1)', async () => {
  const crew = { slug: 'paisalocal', crewName: 'PaisaLocal', leadFirstName: null, yearsInDfw: 20, priceBand: { low: 1000, high: 2000, basis: 'price_list', label: "from PaisaLocal's price list" },
    nextVisitSlot: { slot_date: '2026-12-14T16:00:00.000Z', label: 'Monday, December 14 at 10 AM' }, bookUrl: 'https://www.paisalocal.com/?projectType=concrete&crew=paisalocal' };
  const r = await run(['contractors', '--zip', '75034', '--type', 'outdoor-kitchen'], { status: 200, body: { contractors: [crew] } });
  assert.strictEqual(r.code, 0);
  assert.deepStrictEqual(r.lines, ['PaisaLocal, 20 years in DFW', '  Installed price band, from PaisaLocal\'s price list: $1,000 to $2,000', '  Next site visit: Monday, December 14 at 10 AM', '  Book: https://www.paisalocal.com/?projectType=concrete&crew=paisalocal']);
});

test('parseArgs: boolean flags take no value', () => {
  assert.deepStrictEqual(parseArgs(['estimate', '--sandbox', '--city', 'Keller']), { command: 'estimate', opts: { sandbox: true, city: 'Keller' } });
});
