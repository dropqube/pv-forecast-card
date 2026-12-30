// Promise to users: a card configured for v2.1.0 looks exactly the same after an update.
// Every configuration below is rendered with the released v2.1.0 and with the current build;
// both the markup and the screenshot must be identical.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, sensor } from './helpers.js';

const states = {
  'sensor.today': sensor(28, { estimate: 28, estimate10: 14, site: 9 }),
  'sensor.tomorrow': sensor(12, { estimate10: 5, site: 4 }),
  'sensor.d3': sensor(34, { estimate10: 30 }),
  'sensor.d4': sensor('unavailable'),
  'sensor.d5': sensor('abc'),
  'sensor.remaining': sensor(9),
  'sensor.actual': sensor(18.4),
  'sensor.wh1': sensor(28000, {}, 'Wh'),
  'sensor.wh2': sensor(12000, {}, 'Wh')
};
const base = { type: 'custom:clock-pv-forecast-card', animation_duration: '0s', entity_today: 'sensor.today', entity_tomorrow: 'sensor.tomorrow', entity_day3: 'sensor.d3' };
const many = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`entity_day${i + 3}`, 'sensor.d3']));

const configs = {
  'defaults': {},
  'title and font sizes': { title: 'PV', value_font_size: '12px', day_font_size: '16px' },
  '13 days': many,
  'errors': { entity_day4: 'sensor.d4', entity_day5: 'sensor.d5', entity_day6: 'sensor.missing' },
  'max_value': { max_value: 40 },
  'max_value below data': { max_value: 10 },
  'scale auto': { scale_mode: 'auto' },
  'scale daily': { scale_mode: 'daily' },
  'solid': { bar_style: 'solid' },
  'solid, own colors': { bar_style: 'solid', color_thresholds: [{ value: 0, color: 'red' }, { value: 30, color: 'blue' }] },
  'tiered': { bar_style: 'tiered', max_value: 40 },
  'tiered daily': { bar_style: 'tiered', scale_mode: 'daily' },
  'fixed gradient': { gradient_fixed: true, max_value: 40, bar_color_start: '#ff0000' },
  'segmented sharp': { bar_type: 'segmented', bar_shape: 'sharp', max_value: 40 },
  'digital': { bar_type: 'digital', max_value: 40 },
  'date': { display_mode: 'date' },
  'date numeric': { display_mode: 'date', date_format: 'numeric' },
  'date and weekday': { display_mode: 'date_weekday' },
  'relative': { display_mode: 'relative' },
  'relative +1d': { display_mode: 'relative', relative_plus_one: true },
  'long weekday': { weekday_format: 'long' },
  'narrow weekday': { weekday_format: 'narrow' },
  'day column width': { day_column_width: '7em' },
  'remaining bar': { entity_remaining: 'sensor.remaining', max_value: 40 },
  'remaining low': { entity_remaining: 'sensor.remaining', remaining_threshold: 10, remaining_label: 'Offen' },
  'remaining marker': { entity_remaining: 'sensor.remaining', remaining_indicator: 'marker', max_value: 40 },
  'remaining marker inverted': { entity_remaining: 'sensor.remaining', remaining_indicator: 'marker', remaining_inverted: true, max_value: 40 },
  'actual bar': { entity_actual_today: 'sensor.actual', max_value: 40 },
  'actual marker': { entity_actual_today: 'sensor.actual', actual_indicator: 'marker', max_value: 40 },
  'info attribute': { forecast_attribute: 'estimate10', show_attribute_value: true, max_value: 40 },
  'value attribute': { value_attribute: 'site' },
  'entity as object': { entity_today: { entity: 'sensor.today', attribute: 'site' } },
  'tooltips': { show_tooltips: true },
  'all sensors in Wh': { entity_today: 'sensor.wh1', entity_tomorrow: 'sensor.wh2', entity_day3: undefined },
  'Wh with own maximum': { entity_today: 'sensor.wh1', entity_tomorrow: 'sensor.wh2', entity_day3: undefined, max_value: 40000 },
  'no entity': { entity_today: undefined, entity_tomorrow: undefined, entity_day3: undefined }
};

let env, released, current;
before(async () => {
  env = await openBrowser();
  released = await env.openCard('test/fixtures/card-v2.1.0.js', { legacy: true });
  // No Home Assistant internals here: the card brings its own Lit.
  current = await env.openCard('clock_pv_forecast_card.js');
});
after(() => env.browser.close());

for (const language of ['de', 'en']) {
  for (const [name, config] of Object.entries(configs)) {
    test(`unchanged since v2.1.0 (${language}): ${name}`, async () => {
      const locale = { language };
      const oldCard = await released.render({ ...base, ...config }, states, locale);
      const oldShot = await released.screenshot();
      const newCard = await current.render({ ...base, ...config }, states, locale);
      const newShot = await current.screenshot();
      assert.equal(newCard.html, oldCard.html);
      assert.ok(newShot.equals(oldShot), 'screenshot differs');
      assert.deepEqual(current.errors, []);
    });
  }
}
