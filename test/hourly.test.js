import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, sensor } from './helpers.js';

// The test clock stands at 2026-06-12, 10:00.
const at = (h, day = 12, m = 0) => `2026-06-${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
const states = {
  's.hourly': sensor(12, { detailedHourly: [[9, 1], [12, 5], [13, 4], [14, 2]].map(([h, v]) => ({ period_start: at(h), pv_estimate: v, pv_estimate10: v / 2, pv_estimate90: v * 1.5 })) }),
  's.half': sensor(3, { detailedForecast: [{ period_start: at(12), pv_estimate: 4 }, { period_start: at(12, 12, 30), pv_estimate: 2 }] }),
  's.wh': sensor(9, { wh_period: { [at(11, 13)]: 6000, [at(12, 13)]: 3000, [at(12, 14)]: 9999 } }),
  's.plain': sensor(9), 's.actual': sensor(1.5), 's.actual_wh': sensor(1500, {}, 'Wh')
};

let env, card;
before(async () => { env = await openBrowser(); card = await env.openCard('clock_pv_forecast_card.js'); });
after(async () => { await env.browser.close(); assert.deepEqual(card.errors, []); });

const draw = (config, callWS = '() => Promise.reject(new Error("offline"))') => card.page.evaluate(async ([config, states, callWS]) => {
  const c = document.createElement('clock-pv-forecast-card');
  window.calls = [];
  const answer = eval(callWS);
  c.setConfig(config);
  c.hass = { states, locale: { language: 'de' }, localize: () => '', callWS: m => { window.calls.push(m); return answer(m); } };
  document.body.replaceChildren(c);
  for (let i = 0; i < 5; i++) { await c.updateComplete; await new Promise(r => setTimeout(r, 0)); }
  const root = c.shadowRoot;
  const titles = [...root.querySelectorAll('title, .cell')].map(t => t.title || t.textContent);
  return { titles, calls: window.calls.map(m => m.type), text: root.querySelector('ha-card').textContent.replace(/\s+/g, ' ').trim(), cells: root.querySelectorAll('.cell').length, actual: root.querySelector('.course.actual')?.getAttribute('d'), rays: root.querySelectorAll('.ray').length };
}, [config, states, callWS]);

test('clock: rays, best hours and total from Solcast hours', async () => {
  const r = await draw({ layout: 'clock', entity_today: 's.hourly', best_hours: 3 });
  assert.equal(r.rays, 4);
  assert.match(r.text, /12–15/);
  assert.ok(r.titles.includes('12–13: 5,0 kWh'));
  assert.deepEqual(r.calls, []);
});
test('half-hourly power becomes energy per hour', async () => {
  assert.ok((await draw({ layout: 'clock', entity_today: 's.half' })).titles.includes('12–13: 3,0 kWh'));
});
test('heatmap: Open-Meteo hours of the right day only', async () => {
  const r = await draw({ layout: 'heatmap', entity_today: 's.hourly', entity_tomorrow: 's.wh' });
  assert.ok(r.titles.includes('Sa, 11–12: 6,0 kWh') && r.titles.includes('Sa, 12–13: 3,0 kWh'));
  assert.equal(r.cells, 22);
});
test('sensors without hourly values: a hint instead of an empty card, and no endless requests', async () => {
  for (const layout of ['clock', 'curve', 'heatmap', 'ridge']) {
    const r = await draw({ layout, entity_today: 's.plain' });
    assert.match(r.text, /keine Stundenwerte/);
    assert.equal(r.calls.length, 1, layout);
  }
});
test('Forecast.Solar: asks its action', async () => {
  const r = await draw({ layout: 'clock', entity_today: 's.plain' }, `m => Promise.resolve(m.type === 'call_service' ? { response: { wh_period: { '${at(12)}': 2500 } } } : { config_entry_id: 'e1', platform: 'forecast_solar' })`);
  assert.deepEqual(r.calls, ['config/entity_registry/get', 'call_service']);
  assert.ok(r.titles.includes('12–13: 2,5 kWh'));
});
test('other integrations: asks the energy dashboard', async () => {
  const r = await draw({ layout: 'clock', entity_today: 's.plain' }, `m => Promise.resolve(m.type === 'energy/solar_forecast' ? { e1: { wh_hours: { '${at(12)}': 2500 } } } : { config_entry_id: 'e1', platform: 'x' })`);
  assert.ok(r.titles.includes('12–13: 2,5 kWh'));
});
test('curve: production per hour from history, in kWh and across a reset', async () => {
  const time = (h, m) => new Date(at(h, 12, m)).getTime() / 1000;
  // Yesterday's total is still there at midnight, then the counter starts again.
  const history = [[0, 0, '9000'], [0, 1, '0'], [7, 30, '400'], [8, 30, '1000'], [9, 10, 'unavailable'], [9, 30, '1500']].map(([h, m, s]) => ({ s, lu: time(h, m) }));
  const r = await draw({ layout: 'curve', entity_today: 's.hourly', entity_actual_today: 's.actual_wh' }, `m => Promise.resolve({ 's.actual_wh': ${JSON.stringify(history)} })`);
  assert.ok(r.actual);
  assert.ok(r.titles.includes('Prognose, 9–10: 1,0 kWh, Ist: 0,5 kWh'), r.titles.join('|'));
  assert.ok(r.titles.some(t => t.startsWith('Prognose, 7–8') && t.endsWith('Ist: 0,4 kWh')));
});
