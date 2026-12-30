// Visual editor of the card.
import { LitElement, html, svg, css } from 'lit';
import { FORECAST_KEYS, LAYOUTS, effectiveConfig } from './constants.js';
import { EDITOR_TEXT } from './editor-text.js';

const ENTITY_KEYS = [...FORECAST_KEYS, 'entity_actual_today', 'entity_remaining'];

const text = { text: {} };
const toggle = { boolean: {} };
const color = 'color';
const choice = (...values) => ({ values });

const is = (...layouts) => c => layouts.includes(c.layout);
const bars = is('bars');
const barLike = is('bars', 'columns');
const scaled = is('bars', 'columns', 'ring', 'range', 'suns');
const leveled = is('ring', 'range', 'suns');           // one color per day
const levels = c => c.bar_style !== 'gradient';
const labeled = c => !LAYOUTS[c.layout].todayOnly;     // shows day labels
const production = c => !['heatmap', 'ridge'].includes(c.layout);
const actual = c => production(c) && c.entity_actual_today;
const remaining = c => production(c) && c.entity_remaining;
const remainingBar = c => remaining(c) && bars(c) && c.remaining_indicator === 'bar';
const remainingMarker = c => remaining(c) && bars(c) && c.remaining_indicator === 'marker' && c.entity_today;
const remainingText = c => remaining(c) && !(bars(c) && c.remaining_indicator === 'marker');
const warning = c => remainingText(c) && typeof c.remaining_threshold === 'number';

// Every option: section, input and the condition under which it has an effect.
// test/editor.test.js checks these conditions against the rendered card.
export const OPTIONS = {
  title: ['labels', text],
  display_mode: ['labels', choice('weekday', 'date', 'date_weekday', 'relative'), labeled],
  weekday_format: ['labels', choice('short', 'long', 'narrow'), c => labeled(c) && ['weekday', 'date_weekday'].includes(c.display_mode)],
  date_format: ['labels', choice('short', 'numeric'), c => labeled(c) && ['date', 'date_weekday'].includes(c.display_mode)],
  relative_plus_one: ['labels', toggle, c => labeled(c) && c.display_mode === 'relative' && c.entity_tomorrow],

  scale_mode: ['scale', c => choice('fixed', 'auto', ...(bars(c) ? ['daily'] : [])), scaled],
  max_value: ['scale', { number: { mode: 'box', min: 0, step: 'any' } }, c => scaled(c) && (c.scale_mode === 'fixed' || (c.scale_mode === 'daily' && remainingBar(c)))],

  bar_style: ['look', c => leveled(c) ? choice(['gradient', 'plain'], ['solid', 'levels']) : choice('gradient', 'solid', 'tiered'), c => barLike(c) || leveled(c)],
  bar_color_start: ['look', color, c => barLike(c) && !levels(c)],
  bar_color_end: ['look', color, c => barLike(c) && !levels(c)],
  gradient_fixed: ['look', toggle, c => barLike(c) && c.bar_style !== 'tiered' && (!levels(c) || remainingBar(c))],
  forecast_color: ['look', color, c => !barLike(c) && !(leveled(c) && levels(c))],
  color_thresholds: ['look', 'levels', c => (barLike(c) || leveled(c)) && levels(c)],
  bar_type: ['look', choice('smooth', 'segmented', 'digital'), barLike],
  bar_shape: ['look', choice('rounded', 'sharp'), is('bars', 'columns', 'ring')],
  best_hours: ['look', { number: { mode: 'box', min: 0, max: 12 } }, is('clock')],

  actual_indicator: ['today', choice('bar', 'marker'), c => bars(c) && actual(c)],
  actual_label: ['today', text, actual],
  actual_color: ['today', color, c => actual(c) || (c.layout === 'ring' && remaining(c))],
  remaining_indicator: ['today', choice('bar', 'marker'), c => bars(c) && remaining(c)],
  remaining_label: ['today', text, remainingText],
  remaining_inverted: ['today', toggle, remainingMarker],
  marker_color: ['today', color, remainingMarker],
  remaining_color_start: ['today', color, remainingBar],
  remaining_color_end: ['today', color, remainingBar],
  remaining_threshold: ['today', { number: { mode: 'box', min: 0, step: 'any' } }, remainingText],
  remaining_low_color_start: ['today', color, warning],
  remaining_low_color_end: ['today', color, c => remainingBar(c) && warning(c)],
  remaining_blink: ['today', toggle, c => remainingBar(c) && warning(c)],

  range_low_attribute: ['advanced', 'attribute', is('range')],
  range_high_attribute: ['advanced', 'attribute', is('range')],
  value_attribute: ['advanced', 'attribute', c => c.layout !== 'heatmap' && (c.layout !== 'curve' || actual(c) || remaining(c))],
  forecast_attribute: ['advanced', 'attribute', barLike],
  show_attribute_value: ['advanced', toggle, c => bars(c) && c.forecast_attribute],
  attribute_color: ['advanced', color, c => barLike(c) && c.forecast_attribute],
  value_font_size: ['advanced', text, is('bars', 'columns', 'range', 'suns')],
  day_font_size: ['advanced', text, is('bars', 'columns', 'ring', 'range', 'suns', 'heatmap')],
  day_column_width: ['advanced', text, bars],
  show_tooltips: ['advanced', toggle, bars],
  animation_duration: ['advanced', text, is('bars', 'columns', 'ring')]
};

export const isVisible = (name, config) => !OPTIONS[name][2] || Boolean(OPTIONS[name][2](config));

// Any CSS color without transparency as #rrggbb, otherwise null (e.g. a CSS variable).
let context;
function toHex(value) {
  context ??= document.createElement('canvas').getContext('2d');
  context.fillStyle = '#000000';
  context.fillStyle = value;
  const first = context.fillStyle;
  context.fillStyle = '#ffffff';
  context.fillStyle = value;
  return first === context.fillStyle && /^#[0-9a-f]{6}$/.test(first) ? first : null;
}
const toRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const fromRgb = rgb => `#${rgb.map(v => v.toString(16).padStart(2, '0')).join('')}`;
const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');

const bar = (x, y, w, h) => svg`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"></rect>`;
const ICONS = {
  bars: [bar(4, 6, 30, 5), bar(4, 14, 16, 5), bar(4, 22, 24, 5)],
  columns: [bar(5, 12, 6, 16), bar(14, 18, 6, 10), bar(23, 5, 6, 23), bar(32, 14, 6, 14)],
  ring: svg`<circle cx="20" cy="16" r="10" class="soft"></circle><path class="stroke" d="M20 6A10 10 0 0 1 20 26"></path>`,
  range: [svg`<g class="faded">${bar(8, 6, 24, 5)}${bar(4, 14, 14, 5)}${bar(16, 22, 18, 5)}</g>`, svg`<circle cx="22" cy="8.5" r="3.5"></circle><circle cx="11" cy="16.5" r="3.5"></circle><circle cx="27" cy="24.5" r="3.5"></circle>`],
  suns: svg`<circle cx="9" cy="16" r="5"></circle><circle cx="22" cy="16" r="3"></circle><circle cx="33" cy="16" r="6"></circle>`,
  clock: svg`<path class="stroke thin" d="M20 9V3M25 11L29 6M27 16H34M15 11L11 6M13 16H8"></path><circle cx="20" cy="16" r="5"></circle><path class="stroke thin faded" d="M20 23V26M25 21L27 23M15 21L13 23"></path>`,
  curve: svg`<path class="faded" d="M4 27C14 27 13 6 20 6S26 27 36 27Z"></path><path class="stroke thin" d="M4 27C14 27 13 6 20 6S26 27 36 27"></path>`,
  heatmap: [0, 1, 2].map(r => [0, 1, 2, 3].map(c => svg`<rect x="${5 + c * 8}" y="${5 + r * 8}" width="6" height="6" rx="1" opacity="${[[0.3, 0.8, 1, 0.4], [0.2, 0.4, 0.5, 0.2], [0.4, 1, 0.9, 0.3]][r][c]}"></rect>`)),
  ridge: svg`<path class="faded" d="M4 18C12 18 13 5 20 5S28 18 36 18Z"></path><path d="M4 27C12 27 13 14 20 14S28 27 36 27Z"></path>`
};

export class ClockPvForecastCardEditor extends LitElement {
  static properties = { hass: {}, _config: { state: true } };

  setConfig(config) { this._config = config; }

  get _text() {
    const language = this.hass.locale?.language || 'en';
    return EDITOR_TEXT[language] || EDITOR_TEXT[language.split('-')[0]] || EDITOR_TEXT.en;
  }

  _save(changes) {
    const config = { ...this._config, ...changes };
    for (const [key, value] of Object.entries(changes)) if (value === undefined || value === null || value === '') delete config[key];
    // Helper field written by the editor before v2.1.0.
    delete config.color_thresholds_manual;
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  // Forms report all their fields. Only what the user changed is saved, so that values
  // shown as defaults, hidden ones and entities written as objects stay as they are.
  _formChanged(ev, shown) {
    ev.stopPropagation();
    const value = ev.detail.value;
    const changes = {};
    for (const key of Object.keys({ ...shown, ...value })) {
      if (!same(value[key], shown[key])) changes[key] = Array.isArray(value[key]) ? fromRgb(value[key]) : value[key];
    }
    if (Object.keys(changes).length) this._save(changes);
  }

  // Input and displayed value for one option.
  _field(name, config) {
    let [, input] = OPTIONS[name];
    if (typeof input === 'function') input = input(config);
    let value = config[name];
    let selector = input;
    if (input === color) {
      const hex = toHex(value);
      if (hex) value = toRgb(hex);
      selector = hex ? { color_rgb: {} } : text;
    } else if (input === 'attribute') {
      const entity = this._entityId(FORECAST_KEYS.find(key => this._entityId(key)));
      selector = entity ? { attribute: { entity_id: entity } } : text;
    } else if (input.values) {
      const labels = this._text.choices[name];
      const options = input.values.map(v => Array.isArray(v) ? { value: v[0], label: labels[v[1]] } : { value: v, label: labels[v] });
      // Without the gradient-like styles, "tiered" works like "solid".
      if (name === 'bar_style' && !options.some(o => o.value === value)) value = 'solid';
      selector = { select: { mode: 'dropdown', options } };
    }
    return { schema: { name, selector, ...(selector.select ? { required: true } : {}) }, value: value ?? undefined };
  }

  _entityId(key) {
    const value = this._config[key];
    return value && typeof value === 'object' ? value.entity : value;
  }

  _form(fields) {
    const data = Object.fromEntries(fields.filter(f => f.value !== undefined).map(f => [f.schema.name, f.value]));
    const words = name => {
      const day = name.match(/^entity_day(\d+)$/);
      return day ? [this._text.options.entity_day[0].replace('{n}', day[1])] : this._text.options[name];
    };
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${fields.map(f => f.schema)}
      .computeLabel=${s => words(s.name)[0]}
      .computeHelper=${s => words(s.name)[1]}
      @value-changed=${ev => this._formChanged(ev, data)}
    ></ha-form>`;
  }

  // Days up to the last configured one, plus one more to fill in.
  _sensorKeys(config) {
    const last = FORECAST_KEYS.map(key => Boolean(config[key])).lastIndexOf(true);
    const days = LAYOUTS[config.layout].todayOnly ? ['entity_today'] : FORECAST_KEYS.slice(0, Math.max(2, last + 2));
    return [...days, ...(production(config) ? ['entity_actual_today', 'entity_remaining'] : [])];
  }

  _levelsChanged(ev, levels, index) {
    ev.stopPropagation();
    const { threshold_value, threshold_color } = ev.detail.value;
    const next = levels.map(l => ({ ...l }));
    if (typeof threshold_value === 'number') next[index].value = threshold_value;
    const shown = toHex(next[index].color);
    const picked = Array.isArray(threshold_color) ? fromRgb(threshold_color) : threshold_color;
    if (picked && picked !== shown) next[index].color = picked;
    if (!same(next, levels)) this._save({ color_thresholds: next });
  }

  _renderLevels(levels) {
    const t = this._text;
    const names = s => t.options[s.name]?.[0];
    return html`
      <div class="levels">
        <div class="caption">${t.options.color_thresholds[0]}<small>${t.options.color_thresholds[1]}</small></div>
        ${levels.map((level, i) => {
          const hex = toHex(level.color);
          return html`
            <div class="level">
              <ha-form .hass=${this.hass}
                .data=${{ threshold_value: Number(level.value), threshold_color: hex ? toRgb(hex) : level.color }}
                .schema=${[{ type: 'grid', name: '', column_min_width: '90px', schema: [
                  { name: 'threshold_value', selector: { number: { mode: 'box', step: 'any' } } },
                  { name: 'threshold_color', selector: hex ? { color_rgb: {} } : text }] }]}
                .computeLabel=${names}
                @value-changed=${ev => this._levelsChanged(ev, levels, i)}></ha-form>
              <button type="button" class="plain" ?disabled=${levels.length < 2} title=${t.remove_threshold} aria-label=${t.remove_threshold}
                @click=${() => this._save({ color_thresholds: levels.filter((_, j) => j !== i) })}>✕</button>
            </div>`;
        })}
        <button type="button" class="add" @click=${() => {
          const last = levels[levels.length - 1];
          this._save({ color_thresholds: [...levels, { value: (Number(last?.value) || 0) + 10, color: last?.color || '#2ecc71' }] });
        }}>+ ${t.add_threshold}</button>
      </div>`;
  }

  _renderSection(id, config) {
    let content;
    if (id === 'sensors') {
      content = this._form(this._sensorKeys(config).map(name => ({ schema: { name, selector: { entity: {} } }, value: this._entityId(name) || undefined })));
    } else {
      const names = Object.keys(OPTIONS).filter(name => OPTIONS[name][0] === id && isVisible(name, config));
      if (!names.length) return '';
      const fields = names.filter(name => name !== 'color_thresholds').map(name => this._field(name, config));
      content = html`
        ${fields.length ? this._form(fields) : ''}
        ${names.includes('color_thresholds') ? this._renderLevels(config.color_thresholds || []) : ''}`;
    }
    return html`<details ?open=${id === 'sensors'} id="section-${id}"><summary>${this._text.sections[id]}</summary><div class="content">${content}</div></details>`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const config = effectiveConfig(this._config);
    const t = this._text;
    const tiles = hourly => Object.keys(LAYOUTS).filter(id => Boolean(LAYOUTS[id].hourly) === hourly).map(id => html`
      <button type="button" class="tile" aria-pressed=${config.layout === id} @click=${() => this._save({ layout: id })}>
        <svg viewBox="0 0 40 32" aria-hidden="true">${ICONS[id]}</svg>${t.layouts[id][0]}
      </button>`);
    return html`
      <div class="group">${t.daily}</div>
      <div class="tiles">${tiles(false)}</div>
      <div class="group">${t.hourly}</div>
      <div class="tiles">${tiles(true)}</div>
      <p><b>${t.layouts[config.layout][0]}:</b> ${t.layouts[config.layout][1]} ${LAYOUTS[config.layout].hourly ? t.hourly_source : ''}</p>
      <p class="hint">${t.kept}</p>
      ${['sensors', 'labels', 'scale', 'look', 'today', 'advanced'].map(id => this._renderSection(id, config))}`;
  }

  static styles = css`
    :host { display: block; color: var(--primary-text-color); }
    .group { font-size: 0.9em; color: var(--secondary-text-color); margin: 4px 0; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px; margin-bottom: 12px; }
    button { font: inherit; color: inherit; cursor: pointer; }
    button:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 2px; min-width: 0; font-size: 0.85em; background: none; border: 1px solid var(--divider-color); border-radius: 10px; }
    .tile[aria-pressed="true"] { border-color: var(--primary-color); box-shadow: inset 0 0 0 1px var(--primary-color); font-weight: bold; }
    .tile svg { width: 40px; height: 32px; fill: var(--secondary-text-color); }
    .tile[aria-pressed="true"] svg { fill: var(--primary-color); --icon: var(--primary-color); }
    .tile .stroke, .tile .soft { fill: none; stroke: var(--icon, var(--secondary-text-color)); stroke-width: 5; }
    .tile .thin { stroke-width: 2.5; stroke-linecap: round; }
    .tile .soft, .tile .faded { opacity: 0.35; }
    p { margin: 0 0 8px; line-height: 1.4; }
    .hint, small { font-size: 0.85em; color: var(--secondary-text-color); }
    details { border: 1px solid var(--divider-color); border-radius: 10px; margin-top: 10px; }
    summary { padding: 12px 14px; font-weight: bold; cursor: pointer; border-radius: 10px; }
    .content { padding: 4px 14px 14px; }
    .levels { margin-top: 16px; }
    .caption small { display: block; margin: 2px 0 8px; }
    .level { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .level ha-form { flex: 1; min-width: 0; }
    .plain { border: 0; background: none; padding: 10px; border-radius: 50%; }
    .plain:disabled { opacity: 0.3; cursor: default; }
    .add { background: none; border: 1px solid var(--divider-color); border-radius: 18px; padding: 8px 16px; color: var(--primary-color); }
  `;
}
