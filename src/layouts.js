// Layouts that draw more than one value per day or do without bars.
// Each function gets the card and the configured days.
import { html, svg, css } from 'lit';

const num = v => Math.round(v * 100) / 100;
const polar = (cx, cy, r, angle) => [num(cx + r * Math.sin(angle)), num(cy - r * Math.cos(angle))];
const notice = (card, key) => html`<div class="notice">${card._localize(key)}</div>`;
const facts = card => html`<div class="facts">${card._renderFacts()}</div>`;

// Days with hourly values and the range of hours with sun, widened to at least 7 to 17.
function sunnyHours(card, forecast) {
  const days = forecast.map(item => ({ ...item, label: card._getDayLabel(item.offset), hours: card._hourly(item) }));
  const lit = days.flatMap(d => d.hours ? d.hours.value.flatMap((v, h) => v > 0.005 ? [h] : []) : []);
  return { days, known: days.some(d => d.hours), from: Math.min(7, ...lit), to: Math.max(17, ...lit) + 1 };
}

const ticks = (from, to) => Array.from({ length: 25 }, (_, h) => h).filter(h => h % 3 === 0 && h >= from && h <= to);
const hourTitle = (card, h, v, label = '') => `${label ? `${label}, ` : ''}${h}–${h + 1}: ${card._formatNumberOnly(v)} kWh`;

// Dawn, sunrise, sunset and dusk of today as hours, from the sun entity; null if one of them is missing.
// The entity only knows the next events. Those already over today are taken from tomorrow, a day earlier.
function sunTimes(card) {
  const a = card.config.show_sun && card.hass.states['sun.sun']?.attributes;
  if (!a) return null;
  const today = new Date().toDateString();
  const hour = value => {
    const next = new Date(value);
    const date = [next, new Date(next - 864e5)].find(d => d.toDateString() === today);
    return date ? date.getHours() + date.getMinutes() / 60 : NaN;
  };
  const [dawn, rise, set, dusk] = [a.next_dawn, a.next_rising, a.next_setting, a.next_dusk].map(hour);
  return dawn <= rise && rise < set && set <= dusk ? { dawn, rise, set, dusk } : null;
}

// Half sun on the horizon with an arrow, in a box of 24 by 24.
const sunIcon = up => `M2 20H22M6 20A6 6 0 0 1 18 20M12 ${up ? '10V3M9 6L12 3L15 6' : '3V10M9 7L12 10L15 7'}`;

// The same symbol on the sunrise or sunset line of a drawing.
const sunMark = (x, y, up, color) => svg`<circle class="sun-back" cx="${x}" cy="${y}" r="15"></circle><path class="sun-mark" d="${sunIcon(up)}" transform="translate(${num(x - 12)} ${num(y - 12.5)})" stroke="${color}"></path>`;

function sunFacts(card, sun) {
  if (!sun) return '';
  const time = h => new Date(2000, 0, 1, 0, Math.round(h * 60)).toLocaleTimeString(card.hass.locale?.language, { hour: '2-digit', minute: '2-digit' });
  const icon = up => html`<svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true">${svg`<path d="${sunIcon(up)}"></path>`}</svg>`;
  return html`
    <span class="fact">${icon(true)}<b>${time(sun.rise)}</b> (${time(sun.dawn)})</span>
    <span class="fact">${icon(false)}<b>${time(sun.set)}</b> (${time(sun.dusk)})</span>`;
}

// ---------- range: low to high estimate per day ----------

export function renderRange(card, forecast, maxValue) {
  const c = card.config;
  const unit = card._scaleUnit();
  let anyRange = false;
  const rows = forecast.map(item => {
    const day = card._dayData(item, maxValue);
    const low = card._scaledAttribute(item.entity, c.range_low_attribute);
    const high = card._scaledAttribute(item.entity, c.range_high_attribute);
    const range = day.ok && high >= low;
    anyRange ||= range;
    const at = v => num(card._barWidth(v, maxValue));
    const actual = item.offset === 0 ? card._scaledValue('entity_actual_today') : NaN;
    const color = card._dayColor(day.value);
    const title = card._dayTitle(day) + (range ? ` (${card._formatNumberOnly(low)}–${card._formatNumberOnly(high)})` : '');
    return html`
      <div class="day ${item.offset === 0 ? '' : 'later'}">${day.label}</div>
      <div class="range-track" title="${title}">
        ${range ? html`<div class="range-band" style="left: ${at(low)}%; width: ${num(at(high) - at(low))}%; background: ${color}"></div>` : ''}
        ${isNaN(actual) ? '' : html`<div class="range-actual" style="left: ${at(actual)}%; background: ${c.actual_color}"></div>`}
        ${day.ok ? html`<div class="range-dot" style="left: ${at(day.value)}%; background: ${color}"></div>` : ''}
      </div>
      <div class="value">${day.ok ? `${card._formatNumberOnly(day.value)} ${unit}` : '--'}</div>`;
  });
  return html`<div class="range">${rows}</div>${anyRange ? '' : notice(card, 'no_range')}${facts(card)}`;
}

// ---------- suns: area shows the yield ----------

export function renderSuns(card, forecast, maxValue) {
  const digits = forecast.length > 7 ? 0 : 1;
  return html`
    <div class="suns" role="list" aria-label="${card._localize('forecast')}">
      ${forecast.map(item => {
        const day = card._dayData(item, maxValue);
        const r = Math.sqrt(day.percent / 100) * 36;
        const color = card._dayColor(day.value);
        const rays = Array.from({ length: 12 }, (_, i) => {
          const [x1, y1] = polar(50, 50, r + 4, i * Math.PI / 6);
          const [x2, y2] = polar(50, 50, r + 4 + r * 0.25, i * Math.PI / 6);
          return svg`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3" stroke-linecap="round"></line>`;
        });
        return html`
          <div class="sun ${item.offset === 0 ? 'today' : ''}" role="listitem" title="${card._dayTitle(day)}">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              ${r > 0 ? svg`${rays}<circle cx="50" cy="50" r="${num(r)}" fill="${color}"></circle>` : svg`<circle cx="50" cy="50" r="6" class="empty"></circle>`}
            </svg>
            <b>${day.ok ? card._formatNumberOnly(day.value, digits) : '--'}</b>
            <span>${day.label}</span>
          </div>`;
      })}
    </div>
    <div class="facts">${card._renderFacts()}<span class="unit">${card._scaleUnit()}</span></div>`;
}

// ---------- clock: today on a 24 hour dial, noon at the top ----------

export function renderClock(card, forecast) {
  const today = forecast[0];
  const hours = today && card._hourly(today)?.value;
  if (!hours) return notice(card, 'no_hourly');
  const c = card.config;
  const now = new Date();
  const angle = h => (h - 12) / 12 * Math.PI;
  const max = Math.max(...hours) || 1;

  const count = Math.max(0, Math.min(12, Math.round(Number(c.best_hours) || 0)));
  let best = -1;
  if (count && Math.max(...hours) > 0) {
    const sum = h => hours.slice(h, h + count).reduce((a, b) => a + b, 0);
    best = 0;
    for (let h = 1; h + count <= 24; h++) if (sum(h) > sum(best)) best = h;
  }

  const actual = card._scaledValue('entity_actual_today');
  const value = card._dayData(today, 1).value;
  const unit = card._scaleUnit();
  const hand = angle(now.getHours() + now.getMinutes() / 60);
  const [hx1, hy1] = polar(200, 200, 66, hand);
  const [hx2, hy2] = polar(200, 200, 162, hand);
  const arc = (from, to) => {
    const [x1, y1] = polar(200, 200, 170, from);
    const [x2, y2] = polar(200, 200, 170, to);
    return `M${x1} ${y1}A170 170 0 ${to - from > Math.PI ? 1 : 0} 1 ${x2} ${y2}`;
  };

  const sun = sunTimes(card);
  const sector = (a, b, name) => {
    const large = b - a > 12 ? 1 : 0;
    const [[x1, y1], [x2, y2], [x3, y3], [x4, y4]] = [polar(200, 200, 160, angle(a)), polar(200, 200, 160, angle(b)), polar(200, 200, 72, angle(b)), polar(200, 200, 72, angle(a))];
    return svg`<path class="${name}" d="M${x1} ${y1}A160 160 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A72 72 0 ${large} 0 ${x4} ${y4}Z"></path>`;
  };
  const horizon = (h, up) => {
    const [[x1, y1], [x2, y2]] = [polar(200, 200, 72, angle(h)), polar(200, 200, 160, angle(h))];
    return svg`<line class="horizon" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c.forecast_color}"></line>${sunMark(...polar(200, 200, 136, angle(h)), up, c.forecast_color)}`;
  };

  return html`
    <svg class="clock" viewBox="0 0 400 400" role="img" aria-label="${card._localize('forecast')}">
      ${sun ? [sector(sun.dusk, sun.dawn + 24, 'dark'), sector(sun.dawn, sun.rise, 'twilight'), sector(sun.set, sun.dusk, 'twilight'), horizon(sun.rise, true), horizon(sun.set, false)] : ''}
      <circle cx="200" cy="200" r="72" class="line"></circle>
      <circle cx="200" cy="200" r="160" class="line"></circle>
      ${hours.map((v, h) => {
        const [x1, y1] = polar(200, 200, 80, angle(h + 0.5));
        const [x2, y2] = polar(200, 200, 80 + 72 * v / max, angle(h + 0.5));
        return v > 0.005
          ? svg`<line class="ray" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c.forecast_color}" opacity="${h < now.getHours() ? 0.35 : 1}"><title>${hourTitle(card, h, v)}</title></line>`
          : svg`<circle cx="${x1}" cy="${y1}" r="2" class="night"></circle>`;
      })}
      ${best >= 0 ? svg`<path class="best" d="${arc(angle(best), angle(best + count))}" ></path>` : ''}
      ${[0, 3, 6, 9, 12, 15, 18, 21].map(h => {
        const [x, y] = polar(200, 200, 187, angle(h));
        return svg`<text x="${x}" y="${y + 5}" text-anchor="middle">${h}</text>`;
      })}
      <line class="hand-gap" x1="${hx1}" y1="${hy1}" x2="${hx2}" y2="${hy2}"></line>
      <line class="hand" x1="${hx1}" y1="${hy1}" x2="${hx2}" y2="${hy2}"></line>
      <text class="big" x="200" y="204" text-anchor="middle">${isNaN(actual) ? (isNaN(value) ? '--' : card._formatNumberOnly(value)) : card._formatNumberOnly(actual)}</text>
      <text x="200" y="226" text-anchor="middle">${isNaN(actual) ? `${unit} ${card._localize('expected')}` : `${card._localize('of')} ${isNaN(value) ? '--' : card._formatNumberOnly(value)} ${unit}`}</text>
    </svg>
    <div class="facts">
      ${best >= 0 ? html`<span class="fact"><i style="background: var(--primary-color, #03a9f4)"></i>${card._localize('best').replace('{n}', count)} <b>${best}–${best + count}</b></span>` : ''}
      ${card._renderFacts()}
      ${sunFacts(card, sun)}
    </div>`;
}

// ---------- curve: today, forecast and actual ----------

export function renderCurve(card, forecast) {
  const today = forecast[0];
  const hours = today && card._hourly(today);
  if (!hours) return notice(card, 'no_hourly');
  const c = card.config;
  const lit = sunnyHours(card, forecast);
  const sun = sunTimes(card);
  const from = sun ? Math.min(lit.from, Math.floor(sun.dawn)) : lit.from;
  const to = sun ? Math.max(lit.to, Math.ceil(sun.dusk)) : lit.to;
  const now = new Date();
  const nowHour = now.getHours() + now.getMinutes() / 60;
  const actual = card._actualByHour();
  const top = Math.max(...hours.value, ...(hours.high || []), ...(actual || []).slice(0, now.getHours()), 0.1);
  const step = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find(s => top / s <= 4) || Math.ceil(top / 4);
  const max = Math.ceil(top / step - 1e-9) * step;
  const x = h => num(34 + (h - from) / (to - from) * 358);
  const y = v => num(168 - v / max * 146);
  const points = (values, last = to) => values.flatMap((v, h) => h >= from && h < last ? [`${x(h + 0.5)} ${y(v)}`] : []);
  const line = points(hours.value);
  const done = actual ? points(actual, Math.min(now.getHours(), to)) : [];
  const levels = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);

  return html`
    <svg class="chart" viewBox="0 0 400 190" role="img" aria-label="${card._localize('forecast')}">
      ${sun ? [[from, sun.dawn, 'dark'], [sun.dawn, sun.rise, 'twilight'], [sun.set, sun.dusk, 'twilight'], [sun.dusk, to, 'dark']].map(([a, b, name]) => svg`<rect class="${name}" x="${x(a)}" y="22" width="${num(x(b) - x(a))}" height="146"></rect>`) : ''}
      ${sun ? [sun.rise, sun.set].map(h => svg`<line class="horizon" x1="${x(h)}" x2="${x(h)}" y1="22" y2="168" stroke="${c.forecast_color}"></line>`) : ''}
      ${levels.map(v => svg`<line class="line" x1="34" x2="392" y1="${y(v)}" y2="${y(v)}"></line><text x="28" y="${y(v) + 4}" text-anchor="end">${card._formatNumberOnly(v, step < 1 ? 1 : 0)}</text>`)}
      <text x="0" y="10">kWh</text>
      ${sun ? [sunMark(x(sun.rise), 42, true, c.forecast_color), sunMark(x(sun.set), 42, false, c.forecast_color)] : ''}
      ${hours.low && hours.high
        ? svg`<path d="M${[...points(hours.high), ...points(hours.low).reverse()].join('L')}Z" fill="${c.forecast_color}" opacity="0.25"></path>`
        : svg`<path d="M${x(from + 0.5)} ${y(0)}L${line.join('L')}L${x(to - 0.5)} ${y(0)}Z" fill="${c.forecast_color}" opacity="0.25"></path>`}
      <path class="course" d="M${line.join('L')}" stroke="${c.forecast_color}"></path>
      ${done.length > 1 ? svg`<path class="course actual" d="M${done.join('L')}" stroke="${c.actual_color}"></path>` : ''}
      ${nowHour >= from && nowHour <= to ? svg`<line class="now" x1="${x(nowHour)}" x2="${x(nowHour)}" y1="14" y2="168"></line>
        <text class="strong" x="${x(nowHour) + (nowHour > (from + to) / 2 ? -6 : 6)}" y="20" text-anchor="${nowHour > (from + to) / 2 ? 'end' : 'start'}">${card._localize('now')}</text>` : ''}
      ${ticks(from, to).map(h => svg`<text x="${x(h)}" y="186" text-anchor="middle">${h}</text>`)}
      ${hours.value.map((v, h) => h >= from && h < to ? svg`<rect x="${x(h)}" y="14" width="${num(358 / (to - from))}" height="154" fill="transparent"><title>${hourTitle(card, h, v, card._localize('forecast'))}${actual && h < now.getHours() ? `, ${c.actual_label || card._localize('actual')}: ${card._formatNumberOnly(actual[h])} kWh` : ''}</title></rect>` : '')}
    </svg>
    <div class="facts">${card._renderFacts()}${sunFacts(card, sun)}</div>`;
}

// ---------- heatmap: days as rows, hours as columns ----------

export function renderHeatmap(card, forecast) {
  const { days, known, from, to } = sunnyHours(card, forecast);
  if (!known) return notice(card, 'no_hourly');
  const max = Math.max(...days.flatMap(d => d.hours?.value || [0])) || 1;
  const span = Array.from({ length: to - from }, (_, i) => from + i);
  return html`
    <div class="heatmap">
      ${days.map(day => html`
        <div class="day ${day.offset === 0 ? '' : 'later'}">${day.label}</div>
        <div class="cells ${day.hours ? '' : 'missing'}">
          ${span.map(h => {
            const v = day.hours?.value[h] || 0;
            return html`<div class="cell" title="${day.hours ? hourTitle(card, h, v, day.label) : `${day.label}: ${card._localize('unavailable')}`}"><div style="background: ${card.config.forecast_color}; opacity: ${num(v / max)}"></div></div>`;
          })}
        </div>`)}
      <div></div>
      <div class="cells hours">${span.map(h => html`<span>${h % 3 === 0 ? h : ''}</span>`)}</div>
    </div>`;
}

// ---------- ridge: one mountain per day ----------

export function renderRidge(card, forecast) {
  const { days, known, from, to } = sunnyHours(card, forecast);
  if (!known) return notice(card, 'no_hourly');
  const max = Math.max(...days.flatMap(d => d.hours?.value || [0])) || 1;
  const unit = card._scaleUnit();
  const gap = 25;
  const base = i => 66 + i * gap;
  const x = h => num(88 + (h - from) / (to - from) * 228);
  const mountain = (hours, y) => {
    let [px, py] = [x(from), y];
    let path = `M${px} ${py}`;
    for (let h = from; h < to; h++) {
      const [nx, ny] = [x(h + 0.5), num(y - hours[h] / max * 58)];
      const mid = num((px + nx) / 2);
      path += `C${mid} ${py} ${mid} ${ny} ${nx} ${ny}`;
      [px, py] = [nx, ny];
    }
    return `${path}L${x(to)} ${y}Z`;
  };
  const height = base(days.length - 1);
  return html`
    <svg class="chart" viewBox="0 0 400 ${height + 22}" role="img" aria-label="${card._localize('forecast')}">
      ${days.map((day, i) => {
        const data = card._dayData(day, 1);
        // Later days lie in front and get stronger. The card color underneath hides the mountain behind.
        const path = day.hours && mountain(day.hours.value, base(i));
        const strength = num(0.4 + 0.6 * (days.length > 1 ? i / (days.length - 1) : 1));
        return svg`
          ${path ? svg`<path class="mountain-back" d="${path}"></path><path d="${path}" fill="${card.config.forecast_color}" opacity="${strength}"><title>${card._dayTitle(data)}</title></path>` : ''}
          <text class="${day.offset === 0 ? 'strong' : ''}" x="0" y="${base(i)}">${day.label}</text>
          <text class="strong" x="400" y="${base(i)}" text-anchor="end">${data.ok ? `${card._formatNumberOnly(data.value)} ${unit}` : '--'}</text>`;
      })}
      ${ticks(from, to).map(h => svg`<text x="${x(h)}" y="${height + 18}" text-anchor="middle">${h}</text>`)}
    </svg>`;
}

export const layoutStyles = css`
  .layout-range, .layout-suns, .layout-clock, .layout-curve, .layout-heatmap, .layout-ridge { padding: 1em; color: var(--primary-text-color); }
  .notice { font-size: 0.85em; color: var(--secondary-text-color); padding: 0.4em 0; }
  .day.later { font-weight: normal; color: var(--secondary-text-color); }
  .range, .heatmap { display: grid; align-items: center; column-gap: 0.8em; row-gap: 0.55em; }
  .range { grid-template-columns: fit-content(40%) 1fr auto; }
  .range-track { position: relative; height: 14px; }
  .range-track::before { content: ''; position: absolute; left: 0; right: 0; top: 6px; height: 2px; background: var(--divider-color, #eee); }
  .range-band { position: absolute; top: 0; height: 14px; min-width: 14px; border-radius: 7px; opacity: 0.35; }
  .range-dot { position: absolute; top: -1px; width: 12px; height: 12px; border: 2px solid var(--card-background-color, white); border-radius: 50%; transform: translateX(-50%); }
  .range-actual { position: absolute; top: -3px; width: 3px; height: 20px; border-radius: 2px; transform: translateX(-50%); }
  .facts:empty { display: none; }
  .suns { display: grid; grid-template-columns: repeat(auto-fit, minmax(40px, 1fr)); gap: 0.6em 0.2em; }
  .sun { display: flex; flex-direction: column; align-items: center; min-width: 0; text-align: center; }
  .sun svg { width: 100%; max-width: 64px; }
  .sun .empty { fill: var(--divider-color, #eee); }
  .sun b { font-size: var(--pv-value-font-size, 0.95em); }
  .sun span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; font-size: var(--pv-day-font-size, 0.8em); color: var(--secondary-text-color); }
  .sun.today span { font-weight: bold; color: var(--primary-text-color); }
  .clock, .chart { display: block; width: 100%; margin: 0 auto; overflow: visible; }
  .clock { max-width: 360px; }
  .chart { max-width: 640px; }
  .clock text, .chart text { fill: var(--secondary-text-color); font-size: 13px; }
  .clock text.big { fill: var(--primary-text-color); font-size: 36px; font-weight: bold; }
  .chart text.strong { fill: var(--primary-text-color); font-weight: bold; }
  .line { fill: none; stroke: var(--divider-color, #eee); }
  .ray { stroke-width: 13; stroke-linecap: round; }
  .night { fill: var(--secondary-text-color); opacity: 0.6; }
  .dark { fill: var(--primary-text-color); opacity: 0.16; }
  .twilight { fill: var(--primary-text-color); opacity: 0.07; }
  .horizon { stroke-width: 2; }
  .sun-back { fill: var(--card-background-color, white); }
  .sun-mark { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .sun-icon { width: 1.2em; height: 1.2em; vertical-align: -0.2em; margin-right: 0.3em; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .best { fill: none; stroke: var(--primary-color, #03a9f4); stroke-width: 6; stroke-linecap: round; }
  .hand-gap { stroke: var(--card-background-color, white); stroke-width: 6; }
  .hand { stroke: var(--primary-text-color); stroke-width: 2.5; stroke-linecap: round; }
  .course { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .course.actual { stroke-width: 3; }
  .now { stroke: var(--primary-text-color); stroke-dasharray: 3 4; }
  .heatmap { grid-template-columns: fit-content(35%) 1fr; row-gap: 3px; }
  .cells { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 3px; }
  .cell { height: 22px; border-radius: 4px; overflow: hidden; background: var(--divider-color, #eee); }
  .cell div { height: 100%; }
  .cells.missing { opacity: 0.4; }
  .cells.hours { font-size: 0.8em; color: var(--secondary-text-color); text-align: center; }
  .cells.hours span { overflow: visible; white-space: nowrap; }
  .mountain-back { fill: var(--card-background-color, white); stroke: var(--card-background-color, white); stroke-width: 3; }
`;
