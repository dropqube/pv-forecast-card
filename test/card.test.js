import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, sensor } from './helpers.js';

const states = {
  'sensor.today': sensor(28, { estimate90: 39 }), 'sensor.tomorrow': sensor(12), 'sensor.d3': sensor(34),
  'sensor.today_wh': sensor(28000, {}, 'Wh'), 'sensor.bad': sensor('unavailable'),
  'sensor.actual': sensor(14), 'sensor.actual_high': sensor(33), 'sensor.actual_wh': sensor(14000, {}, 'Wh'), 'sensor.remaining': sensor(7)
};
const base = { animation_duration: '0s', entity_today: 'sensor.today', entity_tomorrow: 'sensor.tomorrow' };
const week = { ...base, entity_day3: 'sensor.d3', entity_day4: 'sensor.bad', entity_day5: 'sensor.today', entity_day6: 'sensor.tomorrow', entity_day7: 'sensor.d3' };
const near = (list, expected) => { assert.equal(list.length, expected.length); list.forEach((v, i) => assert.ok(Math.abs(v - expected[i]) < 0.1, `${list} != ${expected}`)); };

let env, card;
before(async () => { env = await openBrowser(); card = await env.openCard('clock_pv_forecast_card.js'); });
after(async () => { assert.deepEqual(card.errors, []); await env.browser.close(); });
const render = (config, locale) => card.render({ ...base, ...config }, states, locale);

test('actual production above every forecast is not cut off', async () => {
  near((await render({ scale_mode: 'auto', entity_actual_today: 'sensor.actual_high' })).bars, [94.3, 80, 34.3]);
});
test('actual bar shares the scale of today in daily mode', async () => {
  near((await render({ scale_mode: 'daily', entity_actual_today: 'sensor.actual' })).bars, [50, 100, 100]);
  near((await render({ scale_mode: 'daily', entity_actual_today: 'sensor.actual_high' })).bars, [100, 84.8, 100]);
});
test('info attribute above the forecast is not cut off', async () => {
  near((await render({ scale_mode: 'auto', forecast_attribute: 'estimate90' })).markers, [97.5]);
});
test('mixed Wh and kWh sensors share one scale and keep their own text', async () => {
  const r = await render({ entity_today: 'sensor.today_wh', max_value: 40, entity_actual_today: 'sensor.actual_wh' });
  near(r.bars, [35, 70, 30]);
  assert.equal(r.values[1], '28.000,0 Wh');
});
test('tooltips name actual and remaining values correctly', async () => {
  const { tooltips } = await render({ show_tooltips: true, entity_actual_today: 'sensor.actual', entity_remaining: 'sensor.remaining' });
  assert.match(tooltips[0], /Ist: 14,0/); assert.match(tooltips[1], /Rest: 7,0/); assert.match(tooltips[2], /Prognose: 28,0/);
});
test('number format follows the user profile', async () => {
  assert.equal((await render({}, { language: 'de', number_format: 'comma_decimal' })).values[0], '28.0 kWh');
  assert.equal((await render({}, { language: 'en', number_format: 'decimal_comma' })).values[0], '28,0 kWh');
});
test('cleared option falls back to its default', async () => {
  assert.match((await render({ bar_color_start: undefined })).html, /#3498db/);
});
test('unknown layout falls back to bars', async () => {
  assert.equal((await render({ layout: 'nope' })).bars.length, 2);
});
test('nothing breaks before Home Assistant hands over its data', async () => {
  await card.page.evaluate(async config => { const c = document.createElement('clock-pv-forecast-card'); c.setConfig(config); document.body.append(c); await c.updateComplete; }, base);
});
test('narrow cards keep room for the bar', async () => {
  const small = await env.openCard('clock_pv_forecast_card.js', { width: 260 });
  await small.render({ ...base, display_mode: 'date_weekday', weekday_format: 'long' }, states);
  const width = await small.page.evaluate(() => document.querySelector('clock-pv-forecast-card').shadowRoot.querySelector('.bar-container').offsetWidth);
  assert.ok(width > 40, `bar is only ${width}px wide`);
});
test('editor keeps commas inside rgb() colors', async () => {
  const thresholds = await card.page.evaluate(() => {
    const editor = document.createElement('clock-pv-forecast-card-editor');
    editor.hass = {}; editor.setConfig({});
    let config; editor.addEventListener('config-changed', e => { config = e.detail.config; });
    editor._valueChanged({ detail: { value: { color_thresholds_manual: '0:rgb(1, 2, 3), 10:red' } } });
    return config.color_thresholds;
  });
  assert.deepEqual(thresholds, [{ value: 0, color: 'rgb(1, 2, 3)' }, { value: 10, color: 'red' }]);
});

test('columns: heights, values and missing sensors', async () => {
  const r = await card.render({ ...week, layout: 'columns', max_value: 40, entity_actual_today: 'sensor.actual', entity_remaining: 'sensor.remaining' }, states);
  near(r.columns, [70, 30, 85, 0, 70, 30, 85]);
  assert.deepEqual(r.values, ['28,0', '12,0', '34,0', '--', '28,0', '12,0', '34,0']);
  assert.deepEqual(r.facts, ['Ist 14,0 kWh', 'Rest 7,0 kWh']);
});
test('ring: progress from the actual sensor, else from the remaining one', async () => {
  let r = await card.render({ ...week, layout: 'ring', max_value: 40, entity_actual_today: 'sensor.actual', entity_remaining: 'sensor.remaining' }, states);
  near(r.rings, [50, 30, 85, 70, 30, 85]);
  assert.equal(r.center[0], '50 % von 28,0 kWh');
  r = await render({ layout: 'ring', entity_remaining: 'sensor.remaining' });
  assert.equal(r.center[0], '75 % von 28,0 kWh');
  r = await render({ layout: 'ring', entity_actual_today: 'sensor.actual_high' });
  near(r.rings.slice(0, 1), [100]);
  assert.equal(r.center[0], '118 % von 28,0 kWh');
  r = await render({ layout: 'ring', max_value: 40 });
  assert.equal(r.center[0], '28,0 kWh');
  near(r.rings, [70, 30]);
});
test('ring: works without today and with a missing sensor', async () => {
  assert.equal((await render({ layout: 'ring', entity_today: undefined })).rings.length, 1);
  assert.equal((await render({ layout: 'ring', entity_today: 'sensor.bad', entity_actual_today: 'sensor.actual' })).center[0], '-- von --');
});
test('new layouts fit a phone, also with 13 days', async () => {
  const phone = await env.openCard('clock_pv_forecast_card.js', { width: 320 });
  const all = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`entity_day${i + 3}`, 'sensor.d3']));
  for (const layout of ['columns', 'ring']) {
    for (const display_mode of ['weekday', 'date_weekday', 'relative']) {
      assert.equal((await phone.render({ ...base, ...all, layout, display_mode, entity_actual_today: 'sensor.actual' }, states)).overflow, false, `${layout} ${display_mode}`);
    }
  }
});
