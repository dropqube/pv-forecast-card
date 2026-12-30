// Renders the card in Chromium with a minimal stand-in for Home Assistant.
import { chromium } from 'playwright';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

const HA_CARD = `customElements.define('ha-card', class extends HTMLElement {
  set header(v) { this.dataset.header = v ?? ''; }
  connectedCallback() { this.style.display = 'block'; this.style.background = 'white'; }
});`;

// v2.1.0 and older took Lit from this internal Home Assistant element.
const HA_LIT = `import { LitElement, html, css } from 'lit';
class Base extends LitElement {}
Base.prototype.html = html; Base.prototype.css = css;
customElements.define('ha-panel-lovelace', class extends Base {});`;

export const sensor = (state, attributes = {}, unit = 'kWh') => ({
  state: String(state), attributes: { unit_of_measurement: unit, ...attributes }, last_updated: '2026-06-12T08:00:00Z'
});

export async function openBrowser() {
  const browser = await chromium.launch();
  const oldLit = (await build({ stdin: { contents: HA_LIT, resolveDir: root.pathname }, bundle: true, write: false, format: 'iife' })).outputFiles[0].text;

  // file: path of the card, legacy: provide the internal element v2.1.0 needs
  const openCard = async (file, { legacy = false, width = 400, colorScheme, reducedMotion } = {}) => {
    const page = await browser.newPage({ viewport: { width, height: 700 }, colorScheme, reducedMotion });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.clock.setFixedTime(new Date('2026-06-12T10:00:00'));
    await page.setContent('<body style="margin:0;font:14px Arial,sans-serif"></body>');
    await page.addScriptTag({ content: HA_CARD });
    if (legacy) await page.addScriptTag({ content: oldLit });
    await page.addScriptTag({ content: await read(file), type: 'module' });
    await page.waitForFunction(() => customElements.get('clock-pv-forecast-card'));

    // settle: wait until animations have finished
    const render = (config, states, locale = { language: 'de' }, settle = true) => page.evaluate(async ([config, states, locale, settle]) => {
      document.body.replaceChildren();
      const card = document.createElement('clock-pv-forecast-card');
      card.setConfig(config);
      card.hass = { states, locale, localize: () => '' };
      document.body.append(card);
      await card.updateComplete;
      if (settle) await Promise.all(card.shadowRoot.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished));
      const all = s => [...card.shadowRoot.querySelectorAll(s)];
      const width = document.body.clientWidth;
      return {
        html: card.shadowRoot.innerHTML.replace(/<!--.*?-->/gs, '').replace(/\s+/g, ' '),
        bars: all('.bar').map(b => parseFloat(b.style.getPropertyValue('--bar-width'))),
        columns: all('.column-fill').map(b => parseFloat(b.style.getPropertyValue('--bar-height'))),
        rings: all('.ring-fill').map(b => parseFloat(b.getAttribute('stroke-dasharray'))),
        values: all('.value, .column-value').map(v => v.textContent.trim()),
        center: all('.ring-center').map(v => v.textContent.replace(/\s+/g, ' ').trim()),
        facts: all('.fact').map(v => v.textContent.replace(/\s+/g, ' ').trim()),
        tooltips: all('.tooltip-content').map(v => v.textContent.replace(/\s+/g, ' ').trim()),
        markers: all('.attribute-marker, .actual-marker').map(m => parseFloat(m.style.left)),
        overflow: card.shadowRoot.querySelector('ha-card').scrollWidth > width
      };
    }, [config, states, locale, settle]).catch(e => { throw new Error(e.message); });
    return { page, render, errors, screenshot: () => page.screenshot() };
  };
  return { browser, openCard };
}
