// The editor must show exactly the options that have an effect in the chosen layout,
// and it must never lose what is already configured.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openBrowser, sensor } from './helpers.js';

// A second value for every option, different from what the contexts below use.
const OTHER = {
  title: 'X', display_mode: 'date_weekday', weekday_format: 'long', date_format: 'numeric', relative_plus_one: true,
  scale_mode: 'auto', max_value: 77, bar_style: 'solid', bar_color_start: '#010203', bar_color_end: '#010204', gradient_fixed: true,
  forecast_color: '#010205', color_thresholds: [{ value: 0, color: '#010206' }], bar_type: 'digital', bar_shape: 'sharp', best_hours: 5,
  actual_indicator: 'marker', actual_label: 'X1', actual_color: '#010207', remaining_indicator: 'marker', remaining_label: 'X2', remaining_inverted: true,
  marker_color: '#010208', remaining_color_start: '#010209', remaining_color_end: '#01020a', remaining_threshold: 9, remaining_low_color_start: '#01020b',
  remaining_low_color_end: '#01020c', remaining_blink: true, range_low_attribute: 'other', range_high_attribute: 'other2', value_attribute: 'other',
  forecast_attribute: 'other', show_attribute_value: true, attribute_color: '#01020d', value_font_size: '9px', day_font_size: '9px',
  day_column_width: '9em', show_tooltips: true, animation_duration: '3s'
};
const FLIP = { scale_mode: 'fixed', bar_style: 'gradient', display_mode: 'weekday', actual_indicator: 'bar', remaining_indicator: 'bar', forecast_attribute: 'estimate10', remaining_threshold: 1 };

const hourly = Array.from({ length: 24 }, (_, h) => ({ h, v: h > 5 && h < 20 ? 3 - Math.abs(13 - h) / 3 : 0 }));
const hours = day => hourly.map(({ h, v }) => ({ period_start: `2026-06-${day}T${String(h).padStart(2, '0')}:00:00`, pv_estimate: v, pv_estimate10: v / 2, pv_estimate90: v * 1.1 }));
const forecastSensor = (value, day) => sensor(value, {
  estimate10: value * 0.7, estimate90: value * 1.2, other: value * 0.6, other2: value * 1.1,
  detailedHourly: hours(day), detailedHourly_other: hours(day).map((e, i) => i === 12 ? { ...e, pv_estimate: 1, pv_estimate10: 0.5, pv_estimate90: 1.1 } : e)
});
const states = { 's.today': forecastSensor(28, 12), 's.tomorrow': forecastSensor(12, 13), 's.actual': sensor(14, { other: 3 }), 's.remaining': sensor(7, { other: 2 }) };
const entities = { entity_today: 's.today', entity_tomorrow: 's.tomorrow' };
const today = { entity_actual_today: 's.actual', entity_remaining: 's.remaining' };

const contexts = [
  {}, { ...today }, { entity_remaining: 's.remaining' }, { entity_actual_today: 's.actual' },
  { ...today, actual_indicator: 'marker', remaining_indicator: 'marker' }, { ...today, remaining_threshold: 8 },
  { ...today, remaining_threshold: 8, scale_mode: 'daily' }, { ...today, bar_style: 'solid', max_value: 40 }, { bar_style: 'tiered', scale_mode: 'fixed', max_value: 40 },
  { display_mode: 'date' }, { display_mode: 'date_weekday' }, { display_mode: 'relative' }, { scale_mode: 'fixed' }, { scale_mode: 'auto' }, { forecast_attribute: 'estimate10' }
];
const layouts = ['bars', 'columns', 'ring', 'range', 'suns', 'clock', 'curve', 'heatmap', 'ridge'];

let env, card;
before(async () => {
  env = await openBrowser();
  card = await env.openCard('clock_pv_forecast_card.js');
  await card.page.evaluate(() => {
    // Stand-in for the form of Home Assistant.
    // Like the real one, it asks for the label of every entry, also of nameless groups.
    customElements.define('ha-form', class extends HTMLElement {
      set computeLabel(f) { this._label = f; queueMicrotask(() => this.schema.forEach(s => f(s))); }
      get computeLabel() { return this._label; }
    });
    window.openEditor = async (config, language = 'de') => {
      const editor = document.createElement('clock-pv-forecast-card-editor');
      editor.setConfig(config);
      editor.hass = { locale: { language }, states: {} };
      window.saved = undefined;
      editor.addEventListener('config-changed', e => { window.saved = e.detail.config; });
      document.body.replaceChildren(editor);
      await editor.updateComplete;
      window.editor = editor;
      window.forms = [...editor.shadowRoot.querySelectorAll('ha-form')];
    };
    // Report a change the way ha-form does: all fields, one of them new.
    window.change = async (name, value) => {
      const form = window.forms.find(f => f.schema.some(s => s.name === name));
      const next = { ...form.data, [name]: value };
      if (value === undefined) delete next[name];
      form.dispatchEvent(new CustomEvent('value-changed', { detail: { value: next }, bubbles: true, composed: true }));
      await window.editor.updateComplete;
      return window.saved;
    };
  });
});
after(async () => { await env.browser.close(); assert.deepEqual(card.errors, []); });

const shown = async config => {
  await card.page.evaluate(c => window.openEditor(c), config);
  return card.page.evaluate(() => {
    const names = window.forms.flatMap(f => f.schema.map(s => s.name)).filter(Boolean);
    if (window.editor.shadowRoot.querySelector('.levels')) names.push('color_thresholds');
    return names;
  });
};

// Renders one configuration after another and reports what a user would see of each:
// the markup and the font sizes. Unused font size variables do not count.
const look = (list, states) => card.page.evaluate(async ([list, states]) => {
  const result = [];
  for (const config of list) {
    const element = document.createElement('clock-pv-forecast-card');
    element.setConfig(config);
    element.hass = { states, locale: { language: 'de' }, localize: () => '' };
    document.body.replaceChildren(element);
    await element.updateComplete;
    const markup = element.shadowRoot.innerHTML.replace(/<!--.*?-->/gs, '').replace(/--pv-(value|day)-font-size: ?[^;"]*(; )?/g, '');
    const fonts = [...element.shadowRoot.querySelectorAll('ha-card *')].map(e => getComputedStyle(e).fontSize).join();
    result.push(markup + fonts);
  }
  return result;
}, [list, states]);

for (const layout of layouts) {
  test(`${layout}: shows an option exactly when it has an effect`, async () => {
    const wrong = [];
    for (const context of contexts) {
      const config = { ...entities, ...context, layout };
      // The newer layouts scale to the data unless told otherwise; say so explicitly.
      if (layout !== 'bars' && !config.scale_mode && !config.max_value) config.scale_mode = 'auto';
      const visible = await shown(config);
      const variants = Object.entries(OTHER).flatMap(([name, other]) => [other, FLIP[name]].filter(v => v !== undefined).map(value => ({ name, config: { ...config, [name]: value } })));
      const effective = new Set();
      // Some colors only appear above or below the warning threshold.
      for (const remaining of [7, 20]) {
        const [before, ...after] = await look([config, ...variants.map(v => v.config)], { ...states, 's.remaining': sensor(remaining, { other: 2 }) });
        variants.forEach((v, i) => { if (after[i] !== before) effective.add(v.name); });
      }
      for (const name of Object.keys(OTHER)) {
        if (visible.includes(name) !== effective.has(name)) wrong.push(`${name} is ${visible.includes(name) ? 'shown without effect' : 'hidden but has an effect'}: ${JSON.stringify(context)}`);
      }
    }
    assert.deepEqual(wrong, []);
  });
}

test('every option has a label in every language', async () => {
  for (const language of ['de', 'en', 'fr', 'pt-BR', 'pl', 'xx']) {
    for (const layout of layouts) {
      for (const context of contexts) {
        const missing = await card.page.evaluate(async ([c, l]) => {
          await window.openEditor(c, l);
          return window.forms.flatMap(f => f.schema.filter(s => s.name && (!f.computeLabel(s) || (s.selector?.select?.options || []).some(o => !o.label))).map(s => s.name));
        }, [{ ...entities, ...context, layout }, language]);
        assert.deepEqual(missing, []);
      }
    }
  }
});

test('changing the layout keeps every other setting', async () => {
  const config = { type: 'custom:clock-pv-forecast-card', ...entities, ...today, bar_type: 'digital', scale_mode: 'daily', bar_style: 'tiered', marker_color: 'red', foo: 1 };
  await card.page.evaluate(c => window.openEditor(c), config);
  const saved = await card.page.evaluate(async () => { [...window.editor.shadowRoot.querySelectorAll('.tile')][2].click(); await window.editor.updateComplete; return window.saved; });
  assert.deepEqual(saved, { ...config, layout: 'ring' });
  await card.page.evaluate(() => { window.forms = [...window.editor.shadowRoot.querySelectorAll('ha-form')]; });
  assert.deepEqual(await card.page.evaluate(() => window.change('title', 'PV')), { ...config, layout: 'ring', title: 'PV' });
});

test('a change saves only that field, not the defaults around it', async () => {
  const config = { ...entities, entity_today: { entity: 's.today', attribute: 'other' } };
  await card.page.evaluate(c => window.openEditor(c), config);
  assert.deepEqual(await card.page.evaluate(() => window.change('bar_color_start', [255, 0, 16])), { ...config, bar_color_start: '#ff0010' });
  await card.page.evaluate(c => window.openEditor(c), config);
  assert.deepEqual(await card.page.evaluate(() => window.change('entity_tomorrow', undefined)), { entity_today: config.entity_today });
});

test('colors: names become a color picker, CSS variables stay text', async () => {
  await card.page.evaluate(c => window.openEditor(c), { ...entities, bar_color_start: 'red', bar_color_end: 'var(--primary-color)' });
  const fields = await card.page.evaluate(() => { const f = window.forms.find(x => x.schema.some(s => s.name === 'bar_color_start')); return [f.data, f.schema]; });
  assert.deepEqual(fields[0].bar_color_start, [255, 0, 0]);
  assert.equal(fields[0].bar_color_end, 'var(--primary-color)');
  assert.ok(fields[1].find(s => s.name === 'bar_color_end').selector.text);
});

test('color levels can be added, changed and removed', async () => {
  await card.page.evaluate(c => window.openEditor(c), { ...entities, bar_style: 'solid', color_thresholds: [{ value: 0, color: 'red' }, { value: 10, color: 'var(--x)' }] });
  const run = f => card.page.evaluate(f);
  let saved = await run(async () => { window.editor.shadowRoot.querySelector('.add').click(); return window.saved; });
  assert.deepEqual(saved.color_thresholds[2], { value: 20, color: 'var(--x)' });
  saved = await run(async () => {
    await window.editor.updateComplete;
    const form = window.editor.shadowRoot.querySelector('.level ha-form');
    form.dispatchEvent(new CustomEvent('value-changed', { detail: { value: { ...form.data, threshold_value: 5 } } }));
    return window.saved;
  });
  assert.deepEqual(saved.color_thresholds[0], { value: 5, color: 'red' });
  saved = await run(async () => { await window.editor.updateComplete; window.editor.shadowRoot.querySelector('.plain').click(); return window.saved; });
  assert.deepEqual(saved.color_thresholds.map(l => l.value), [10, 20]);
});

test('offers one more day than configured', async () => {
  assert.ok(!(await shown({ entity_today: 's.today' })).includes('entity_day3'));
  const names = await shown({ ...entities, entity_day3: 's.today' });
  assert.ok(names.includes('entity_day4') && !names.includes('entity_day5'));
});
