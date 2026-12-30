// Source of the card. The file users install, clock_pv_forecast_card.js in the
// repository root, is built from this one with "npm run build".
import { LitElement, html, svg, css } from 'lit';
import { FORECAST_KEYS, LAYOUTS, effectiveConfig } from './constants.js';
import { ClockPvForecastCardEditor } from './editor.js';
import { fetchActualByHour, fetchHourly, hourlyFromAttributes } from './hourly.js';
import { layoutStyles, renderClock, renderCurve, renderHeatmap, renderRange, renderRidge, renderSuns } from './layouts.js';

const CARD_VERSION = "3.0.0";
console.info(`📦 clock-pv-forecast-card v${CARD_VERSION} loaded`);

// Energy units that can be converted into each other.
const ENERGY_UNITS = { Wh: 0.001, kWh: 1, MWh: 1000 };

// Number format settings of the Home Assistant user profile.
const NUMBER_LOCALES = { comma_decimal: ['en-US', 'en'], decimal_comma: ['de', 'es', 'it'], space_comma: ['fr', 'sv', 'cs'], quote_decimal: ['de-CH'] };

const translations = {
  en: { best: "Best {n} h", no_hourly: "No hourly values available for these sensors", no_range: "The sensors have no attribute for the range", expected: "expected", now: "Now", of: "of", forecast: "Forecast", remaining: "Remaining", last_updated: "Last updated", today: "Today", tomorrow: "Tomorrow", error_config: "Configuration Error", error_entity: "At least one forecast entity must be defined", unavailable: "Unavailable", unknown: "Unknown", actual: "Actual", config_required: "Configuration is required" },
  de: { best: "Beste {n} Std.", no_hourly: "Für diese Sensoren gibt es keine Stundenwerte", no_range: "Den Sensoren fehlt das Attribut für die Spannweite", expected: "erwartet", now: "Jetzt", of: "von", forecast: "Prognose", remaining: "Rest", last_updated: "Zuletzt aktualisiert", today: "Heute", tomorrow: "Morgen", error_config: "Konfigurationsfehler", error_entity: "Mindestens eine Prognose-Entität muss definiert sein", unavailable: "Nicht verfügbar", unknown: "Unbekannt", actual: "Ist", config_required: "Konfiguration erforderlich" },
  fr: { best: "Meilleures {n} h", no_hourly: "Aucune valeur horaire pour ces capteurs", no_range: "Les capteurs n'ont pas d'attribut pour la plage", expected: "attendus", now: "Maintenant", of: "sur", forecast: "Prévisions", remaining: "Restant", last_updated: "Dernière mise à jour", today: "Aujourd'hui", tomorrow: "Demain", error_config: "Erreur de configuration", error_entity: "Au moins une entité de prévision doit être définie", unavailable: "Indisponible", unknown: "Inconnu", actual: "Réel", config_required: "Configuration requise" },
  es: { best: "Mejores {n} h", no_hourly: "No hay valores por hora para estos sensores", no_range: "Los sensores no tienen atributo para el rango", expected: "previstos", now: "Ahora", of: "de", forecast: "Pronóstico", remaining: "Restante", last_updated: "Última actualización", today: "Hoy", tomorrow: "Mañana", error_config: "Error de configuración", error_entity: "Debe definirse al menos una entidad de pronóstico", unavailable: "No disponible", unknown: "Desconocido", actual: "Real", config_required: "Se requiere configuración" },
  it: { best: "Migliori {n} h", no_hourly: "Nessun valore orario per questi sensori", no_range: "I sensori non hanno l'attributo per l'intervallo", expected: "previsti", now: "Ora", of: "di", forecast: "Previsione", remaining: "Rimanente", last_updated: "Ultimo aggiornamento", today: "Oggi", tomorrow: "Domani", error_config: "Errore di configurazione", error_entity: "Deve essere definita almeno un'entità di previsione", unavailable: "Non disponibile", unknown: "Sconosciuto", actual: "Effettivo", config_required: "Configurazione richiesta" },
  nl: { best: "Beste {n} uur", no_hourly: "Geen uurwaarden voor deze sensoren", no_range: "De sensoren hebben geen attribuut voor de bandbreedte", expected: "verwacht", now: "Nu", of: "van", forecast: "Verwachting", remaining: "Resterend", last_updated: "Laatst bijgewerkt", today: "Vandaag", tomorrow: "Morgen", error_config: "Configuratiefout", error_entity: "Ten minste één prognose-entiteit moet worden gedefinieerd", unavailable: "Niet beschikbaar", unknown: "Onbekend", actual: "Werkelijk", config_required: "Configuratie vereist" }
};

class ClockPvForecastCard extends LitElement {
  static properties = { hass: {}, config: {}, _refresh: { state: true } };

  static getConfigElement() {
    return document.createElement("clock-pv-forecast-card-editor");
  }

  static getStubConfig() {
    return {
      entity_today: "sensor.energy_production_today",
      entity_tomorrow: "sensor.energy_production_tomorrow",
      scale_mode: "auto",
      display_mode: "weekday",
      bar_style: "gradient",
      bar_type: "smooth"
    };
  }

  // Masonry view: 1 unit = 50px. Each row is roughly 22px high plus padding/header.
  getCardSize() {
    if (!this.config) return 1;
    if (this.config.layout !== 'bars') return ({ ring: 5, clock: 7, suns: 3 }[this.config.layout] || 4) + (this.config.title ? 1 : 0);
    let rows = FORECAST_KEYS.filter(k => this.config[k]).length;
    if (this.config.entity_remaining && this.config.remaining_indicator === 'bar') rows++;
    if (this.config.entity_actual_today && this.config.actual_indicator === 'bar') rows++;
    const header = this.config.title ? 60 : 0;
    return Math.max(1, Math.ceil((rows * 22 + 32 + header) / 50));
  }

  // Sections view (HA 2024.11+): full width by default, height follows the content.
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  constructor() {
    super();
    this._weekdayCache = {};
    this._dateCache = {};
    this._cacheDate = new Date().toDateString();
    this._configError = null;
    this._remote = {};
    this._refresh = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    // The clock and the curve move with the time, also when no sensor changes.
    this._timer = setInterval(() => { if (LAYOUTS[this.config?.layout]?.todayOnly) this._refresh++; }, 60000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
  }

  updated() {
    if (!this.hass || !this.config || this._configError || !LAYOUTS[this.config.layout].hourly) return;
    for (const { offset, entity } of this._forecastItems()) {
      if (!hourlyFromAttributes(this.hass.states[entity], offset)) {
        this._load(`hourly ${entity}`, this.hass.states[entity]?.last_updated, 15, () => fetchHourly(this.hass, entity));
      }
    }
    const actual = this._entityId('entity_actual_today');
    if (this.config.layout === 'curve' && actual) this._load(`actual ${actual}`, new Date().toDateString(), 5, () => fetchActualByHour(this.hass, actual));
  }

  // Load something once per version and at most every few minutes. A failure counts as "nothing there".
  _load(key, version, minutes, fetch) {
    const known = this._remote[key];
    if (known && known.version === version && Date.now() - known.time < minutes * 60000) return;
    this._remote[key] = { version, time: Date.now(), data: known?.data };
    fetch().catch(() => null).then(data => {
      this._remote[key] = { ...this._remote[key], data };
      this._refresh++;
    });
  }

  // Hourly forecast of a day in kWh: { value, low, high }, each an array of 24 numbers, or null.
  _hourly({ entity, offset }) {
    return hourlyFromAttributes(this.hass.states[entity], offset) || hourlyFromAttributes({ attributes: this._remote[`hourly ${entity}`]?.data || {} }, offset);
  }

  _actualByHour() {
    const entity = this._entityId('entity_actual_today');
    const data = entity && this._remote[`actual ${entity}`]?.data;
    const factor = ENERGY_UNITS[entity && this._entityUnit(entity)] || 1;
    return data ? data.map(v => v * factor) : null;
  }

  // Configured forecast sensors in day order.
  _forecastItems() {
    const items = [];
    FORECAST_KEYS.forEach((key, offset) => {
      const entity = this._entityId(key);
      if (entity) items.push({ offset, entity, attribute: this._valueAttribute(key) });
    });
    return LAYOUTS[this.config.layout].todayOnly ? items.filter(i => i.offset === 0) : items;
  }

  _localize(key) {
    const lang = this.hass?.locale?.language || 'en';
    const dict = translations[lang] || translations[lang.split('-')[0]] || translations['en'];
    return dict[key] || translations['en'][key];
  }

  setConfig(config) {
    if (!config) { this._configError = "config_missing"; return; }
    this.config = effectiveConfig(config);

    const hasEntity = FORECAST_KEYS.some(key => this._entityId(key));
    this._configError = hasEntity ? null : "entity_missing";

    if (!this.config.day_column_width) {
      if (this.config.display_mode === 'date') this.config.day_column_width = '3.5em';
      else if (this.config.display_mode === 'date_weekday') this.config.day_column_width = '6em';
      else if (this.config.display_mode === 'relative') this.config.day_column_width = '2.5em';
      else {
        const map = { narrow: '1.5em', short: '2.5em', long: '5em' };
        this.config.day_column_width = map[this.config.weekday_format] || '2.5em';
      }
    }

    this._weekdayCache = {};
    this._dateCache = {};
  }

  // Entity config values may be a plain entity id ("sensor.x") or, in YAML,
  // an object { entity: "sensor.x", attribute: "attr_name" } (issue #40).
  _entityId(key) {
    const v = this.config?.[key];
    if (!v) return null;
    if (typeof v === 'string') return v;
    return typeof v === 'object' && v.entity ? v.entity : null;
  }

  _valueAttribute(key) {
    const v = this.config?.[key];
    if (v && typeof v === 'object' && v.attribute) return v.attribute;
    return this.config?.value_attribute || null;
  }

  // Numeric value of an entity: the configured attribute if present and numeric, otherwise the state.
  _numericValue(stateObj, attribute) {
    if (!stateObj) return NaN;
    if (attribute && stateObj.attributes) {
      const attrVal = parseFloat(stateObj.attributes[attribute]);
      if (!isNaN(attrVal)) return attrVal;
    }
    return parseFloat(stateObj.state);
  }

  _entityUnit(entity) {
    return this.hass.states[entity]?.attributes?.unit_of_measurement || 'kWh';
  }

  // All bars share one unit: that of the forecast sensors, or kWh if those are mixed.
  _scaleUnit() {
    const units = new Set(FORECAST_KEYS.map(k => this._entityId(k)).filter(e => e && this.hass.states[e]).map(e => this._entityUnit(e)));
    return units.size === 1 ? [...units][0] : 'kWh';
  }

  // Convert a sensor value to the unit of the scale (Wh, kWh and MWh only).
  _toScale(value, entity) {
    const from = this._entityUnit(entity);
    const to = this._scaleUnit();
    if (from === to || !ENERGY_UNITS[from] || !ENERGY_UNITS[to]) return value;
    return value * ENERGY_UNITS[from] / ENERGY_UNITS[to];
  }

  // Value of a configured entity in the unit of the scale, NaN if there is none.
  _scaledValue(key) {
    const entity = this._entityId(key);
    if (!entity) return NaN;
    return this._toScale(this._numericValue(this.hass.states[entity], this._valueAttribute(key)), entity);
  }

  // Value of an attribute in the unit of the scale.
  _scaledAttribute(entity, attribute) {
    if (!attribute) return NaN;
    return this._toScale(parseFloat(this.hass.states[entity]?.attributes?.[attribute]), entity);
  }

  _scaledInfoAttribute(entity) { return this._scaledAttribute(entity, this.config.forecast_attribute); }

  // In 'daily' mode today's row and the actual row share one scale.
  _todayMax() {
    const max = Math.max(...[this._scaledValue('entity_today'), this._scaledValue('entity_actual_today')].filter(v => !isNaN(v)), 0);
    return max > 0 ? max : 1;
  }

  _allEntityIds() {
    return [...FORECAST_KEYS, 'entity_remaining', 'entity_actual_today']
      .map(k => this._entityId(k))
      .filter(Boolean);
  }

  shouldUpdate(changedProperties) {
    if (changedProperties.has('config') || changedProperties.has('_refresh')) return true;
    // Day labels change at midnight even if no entity changes.
    if (this._cacheDate !== new Date().toDateString()) return true;
    if (changedProperties.has('hass')) {
      const oldHass = changedProperties.get('hass');
      if (!oldHass || !this.config) return true;
      if (oldHass.locale?.language !== this.hass.locale?.language || oldHass.locale?.number_format !== this.hass.locale?.number_format) {
        this._weekdayCache = {};
        this._dateCache = {};
        return true;
      }
      for (const e of this._allEntityIds()) {
        if (oldHass.states[e] !== this.hass.states[e]) return true;
      }
    }
    return false;
  }

  _checkCacheDate() {
    const today = new Date().toDateString();
    if (this._cacheDate !== today) {
      this._weekdayCache = {};
      this._dateCache = {};
      this._cacheDate = today;
    }
  }

  render() {
    this._checkCacheDate();
    if (this._configError) {
      const errorTitle = this._localize('error_config');
      const errorMsg = this._configError === 'config_missing' ? this._localize('config_required') : this._localize('error_entity');
      return html`
        <ha-card style="padding: 16px; background-color: var(--error-color, #e74c3c); color: var(--text-primary-color, white);">
            <div style="font-weight: bold; margin-bottom: 8px;">⚠️ ${errorTitle}</div>
            <div>${errorMsg}</div>
        </ha-card>`;
    }

    if (!this.hass) return html``;

    const forecast = this._forecastItems();
    const maxValue = this._getForecastMaxValue();

    const fontVars = [
      this.config.value_font_size ? `--pv-value-font-size: ${this.config.value_font_size}` : '',
      this.config.day_font_size ? `--pv-day-font-size: ${this.config.day_font_size}` : ''
    ].filter(Boolean).join('; ');

    if (this.config.layout !== 'bars') {
      return html`
        <ha-card .header=${this.config.title || undefined}>
          <div class="layout-${this.config.layout} ${this.config.title ? 'titled' : ''}" style="${fontVars}">
            ${this._renderLayout(forecast, maxValue)}
          </div>
        </ha-card>`;
    }

    return html`
      <ha-card .header=${this.config.title || undefined}>
        <div class="forecast-rows" role="table" aria-label="${this._localize('forecast')}" style="${fontVars}">
          ${this.config.entity_actual_today && this.config.actual_indicator === 'bar' ? this._renderActualBar(maxValue) : ''}
          ${this.config.entity_remaining && this.config.remaining_indicator === 'bar' ? this._renderRemainingBar(maxValue) : ''}
          ${forecast.map(item => this._renderForecastRow(item, maxValue))}
        </div>
      </ha-card>
    `;
  }

  _getThresholdColor(value) {
    const thresholds = this.config.color_thresholds || [];
    const sorted = [...thresholds].sort((a, b) => b.value - a.value);
    for (const t of sorted) {
      if (value >= t.value) return t.color;
    }
    return this.config.bar_color_start;
  }

  _renderForecastRow(item, maxValue) {
    const entityState = this.hass.states[item.entity];
    const value = this._numericValue(entityState, item.attribute);

    // A valid attribute value is used even if the state itself is unavailable (issue #40).
    if (!entityState || (isNaN(value) && ['unavailable', 'unknown'].includes(entityState.state))) {
      return this._renderErrorRow(item, this.hass.localize(`state.default.${entityState?.state}`) || this._localize(entityState?.state || 'unavailable'));
    }
    if (isNaN(value)) return this._renderErrorRow(item, this._localize('unknown'));

    const dayLabel = this._getDayLabel(item.offset);

    const scaled = this._toScale(value, item.entity);
    let rowMax = maxValue;
    if (this.config.scale_mode === 'daily') rowMax = item.offset === 0 ? this._todayMax() : (scaled > 0 ? scaled : 1);
    const barWidthVal = this._barWidth(scaled, rowMax);

    let backgroundValue;
    if (this.config.bar_style === 'solid') {
      backgroundValue = this._getThresholdColor(scaled);
    } else if (this.config.bar_style === 'tiered') {
      // Tiers are relative to the row scale so that colors match the kWh values,
      // also in 'daily' mode (in fixed/auto mode rowMax equals the global maxValue).
      backgroundValue = this._getTieredBackground(rowMax);
    } else {
      backgroundValue = `linear-gradient(to right, ${this.config.bar_color_start}, ${this.config.bar_color_end})`;
    }

    const barStyle = `--bar-width: ${barWidthVal}%; --bar-bg: ${backgroundValue}; --animation-time: ${this.config.animation_duration}`;
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : 'type-smooth';
    const barShapeClass = `shape-${this.config.bar_shape || 'rounded'}`;
    const isFixedGradient = this.config.gradient_fixed || this.config.bar_style === 'tiered';

    let attributeMarker = '';

    const info = this._scaledInfoAttribute(item.entity);
    if (!isNaN(info)) {
      attributeMarker = html`<div class="attribute-marker" style="left: ${this._barWidth(info, rowMax)}%; --attr-color: ${this.config.attribute_color || '#f39c12'};"></div>`;
    }

    let remainingDot = '';
    let remainingText = '';
    const remainingEntity = this._entityId('entity_remaining');

    if (item.offset === 0 && this.config.remaining_indicator === 'marker' && remainingEntity) {
      const remainingState = this.hass.states[remainingEntity];
      const remaining = this._numericValue(remainingState, this._valueAttribute('entity_remaining'));
      if (remainingState) {
        if (!isNaN(remaining) && remaining >= 0 && value > 0) {
          const left = this._toScale(remaining, remainingEntity);
          let positionPercent;

          if (this.config.remaining_inverted) {
            const ratio = Math.min(left / scaled, 1.0);
            positionPercent = ratio * barWidthVal;
          } else {
            const consumed = Math.max(0, scaled - left);
            const ratio = consumed / scaled;
            positionPercent = ratio * barWidthVal;
          }

          remainingDot = html`
            <div class="remaining-dot" 
                 style="left: ${positionPercent}%; --marker-color: ${this.config.marker_color}"
                 title="${this._localize('remaining')}: ${this._formatValue(remaining, remainingEntity)}">
            </div>`;

          remainingText = html`
            <div class="remaining-text-inside" 
                 style="left: ${positionPercent}%;">
              ${this._formatValue(remaining, remainingEntity)}
            </div>`;
        }
      }
    }

    // Actual production today as a marker inside today's bar (issue #39).
    let actualMarker = '';
    const actualEntity = this._entityId('entity_actual_today');
    if (item.offset === 0 && this.config.actual_indicator === 'marker' && actualEntity) {
      const actual = this._numericValue(this.hass.states[actualEntity], this._valueAttribute('entity_actual_today'));
      if (!isNaN(actual) && actual >= 0) {
        const actualPos = this._barWidth(this._toScale(actual, actualEntity), rowMax);
        actualMarker = html`
          <div class="actual-marker" style="left: ${actualPos}%; --actual-color: ${this.config.actual_color}"
               title="${this.config.actual_label || this._localize('actual')}: ${this._formatValue(actual, actualEntity)}"></div>`;
      }
    }

    let displayValue = this._formatValue(value, item.entity);
    if (this.config.show_attribute_value && this.config.forecast_attribute && entityState.attributes[this.config.forecast_attribute] !== undefined) {
      const attrVal = parseFloat(entityState.attributes[this.config.forecast_attribute]);
      if (!isNaN(attrVal)) {
        displayValue += ` (${this._formatNumberOnly(attrVal)})`;
      }
    }

    return html`
      <div class="forecast-row" role="row">
        <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${dayLabel}</div>
        <div class="bar-container ${barShapeClass} ${isFixedGradient ? 'fixed-gradient' : ''}" role="cell">
          <div class="bar ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
          ${attributeMarker}
          ${actualMarker}
          ${remainingDot}${remainingText}
          ${this.config.show_tooltips ? this._renderTooltip(value, item.entity, dayLabel) : ''}
        </div>
        <div class="value" role="cell">${displayValue}</div>
      </div>`;
  }

  _getTieredBackground(max, direction = 'to right') {
    if (max <= 0) return this.config.bar_color_start;

    // Sort thresholds: e.g. [{0, red}, {10, yellow}, {20, green}]
    // We need to fill the bar from 0 to 100% (where 100% = max)
    // Range 0 -> 10 (value) : 0% -> 10/max % : Color Red
    // Range 10 -> 20 (value) : 10/max % -> 20/max % : Color Yellow
    // Range 20 -> max (value) : 20/max % -> 100% : Color Green

    let thresholds = this.config.color_thresholds || [];
    // Ensure we have a sorted list
    thresholds = [...thresholds].sort((a, b) => a.value - b.value);

    // If no thresholds, fallback
    if (thresholds.length === 0) return this.config.bar_color_start;

    let gradientStops = [];

    // Iterate thresholds
    for (let i = 0; i < thresholds.length; i++) {
      const current = thresholds[i];
      const next = thresholds[i + 1]; // undefined if last

      const startVal = current.value;
      const endVal = next ? next.value : max; // if last, go to max

      // Convert to percentages relative to max
      const startP = Math.max(0, Math.min((startVal / max) * 100, 100));
      const endP = Math.max(0, Math.min((endVal / max) * 100, 100));

      // If range is valid (start < end)
      if (endP > startP) {
        gradientStops.push(`${current.color} ${startP}%`);
        gradientStops.push(`${current.color} ${endP}%`);
      }
    }

    if (gradientStops.length === 0) return this.config.bar_color_start;

    return `linear-gradient(${direction}, ${gradientStops.join(', ')})`;
  }

  _renderErrorRow(item, errorMessage) {
    const dayLabel = this._getDayLabel(item.offset);
    return html`
        <div class="forecast-row error" role="row">
            <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${dayLabel}</div>
            <div class="bar-container error" role="cell">
                <div class="error-text">${errorMessage}</div>
            </div>
            <div class="value error" role="cell">--</div>
        </div>`;
  }

  _renderRemainingBar(maxValue) {
    const remainingEntity = this._entityId('entity_remaining');
    const entityState = this.hass.states[remainingEntity];
    const remainingLabel = this.config.remaining_label || this._localize('remaining');
    const remaining = this._numericValue(entityState, this._valueAttribute('entity_remaining'));

    if (!entityState || (isNaN(remaining) && ['unavailable', 'unknown'].includes(entityState.state))) {
      return this._errorBar(remainingLabel, this.hass.localize(`state.default.${entityState?.state}`) || this._localize('unavailable'));
    }
    if (isNaN(remaining)) return this._errorBar(remainingLabel, this._localize('unknown'));

    const belowThreshold = this.config.remaining_threshold !== null && remaining <= this.config.remaining_threshold;
    const start = belowThreshold ? this.config.remaining_low_color_start : this.config.remaining_color_start;
    const end = belowThreshold ? this.config.remaining_low_color_end : this.config.remaining_color_end;

    const barStyle = `--bar-width: ${this._barWidth(this._toScale(remaining, remainingEntity), maxValue)}%; --bar-bg: linear-gradient(to left, ${start}, ${end}); --animation-time: ${this.config.animation_duration}`;
    const blinkClass = belowThreshold && this.config.remaining_blink ? 'blink' : '';
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : 'type-smooth';
    const barShapeClass = `shape-${this.config.bar_shape || 'rounded'}`;

    return html`
        <div class="forecast-row">
            <div class="day" style="min-width: ${this.config.day_column_width}">${remainingLabel}</div>
            <div class="bar-container rtl ${barShapeClass} ${(this.config.gradient_fixed || this.config.bar_style === 'tiered') ? 'fixed-gradient' : ''}">
                <div class="bar ${blinkClass} ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(remaining, remainingEntity, remainingLabel, 'remaining') : ''}
            </div>
            <div class="value">${this._formatValue(remaining, remainingEntity)}</div>
        </div>`;
  }

  // Actual production today as its own row, filled left-to-right (issue #39).
  _renderActualBar(maxValue) {
    const actualEntity = this._entityId('entity_actual_today');
    const entityState = this.hass.states[actualEntity];
    const label = this.config.actual_label || this._localize('actual');
    const actual = this._numericValue(entityState, this._valueAttribute('entity_actual_today'));

    if (!entityState || (isNaN(actual) && ['unavailable', 'unknown'].includes(entityState.state))) {
      return this._errorBar(label, this.hass.localize(`state.default.${entityState?.state}`) || this._localize('unavailable'));
    }
    if (isNaN(actual)) return this._errorBar(label, this._localize('unknown'));

    const rowMax = this.config.scale_mode === 'daily' && this._entityId('entity_today') ? this._todayMax() : maxValue;
    const barStyle = `--bar-width: ${this._barWidth(this._toScale(actual, actualEntity), rowMax)}%; --bar-bg: ${this.config.actual_color}; --animation-time: ${this.config.animation_duration}`;
    const barTypeClass = this.config.bar_type ? `type-${this.config.bar_type}` : 'type-smooth';
    const barShapeClass = `shape-${this.config.bar_shape || 'rounded'}`;

    return html`
        <div class="forecast-row" role="row">
            <div class="day" role="cell" style="min-width: ${this.config.day_column_width}">${label}</div>
            <div class="bar-container ${barShapeClass}" role="cell">
                <div class="bar ${barTypeClass} ${barShapeClass}" style="${barStyle}"></div>
                ${this.config.show_tooltips ? this._renderTooltip(actual, actualEntity, label, 'actual') : ''}
            </div>
            <div class="value" role="cell">${this._formatValue(actual, actualEntity)}</div>
        </div>`;
  }

  _errorBar(label, msg) {
    return html`
        <div class="forecast-row error">
            <div class="day" style="min-width: ${this.config.day_column_width}">${label}</div>
            <div class="bar-container error">
                <div class="error-text">${msg}</div>
            </div>
            <div class="value error">--</div>
        </div>`;
  }

  _renderTooltip(value, entity, dayLabel, kind = 'forecast') {
    const state = this.hass.states[entity];
    let lastUpdated = this._localize('unknown');
    if (state?.last_updated) lastUpdated = new Date(state.last_updated).toLocaleString(this.hass.locale?.language || undefined);

    return html`
        <div class="tooltip">
            <div class="tooltip-content">
                <strong>${dayLabel}</strong><br>
                ${this._localize(kind)}: ${this._formatValue(value, entity)}<br>
                <small>${this._localize('last_updated')}: ${lastUpdated}</small>
            </div>
        </div>`;
  }

  _numberLocale() {
    const format = this.hass.locale?.number_format;
    if (format === 'system') return undefined;
    return NUMBER_LOCALES[format] || this.hass.locale?.language || 'en';
  }

  _formatNumberOnly(value, digits = 1) {
    const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    if (this.hass.locale?.number_format === 'none') return new Intl.NumberFormat('en-US', { ...options, useGrouping: false }).format(value);
    return new Intl.NumberFormat(this._numberLocale(), options).format(value);
  }

  _formatValue(value, entity) { return `${this._formatNumberOnly(value)} ${this._entityUnit(entity)}`; }

  _renderLayout(forecast, maxValue) {
    switch (this.config.layout) {
      case 'columns': return this._renderColumns(forecast, maxValue);
      case 'ring': return this._renderRing(forecast, maxValue);
      case 'range': return renderRange(this, forecast, maxValue);
      case 'suns': return renderSuns(this, forecast, maxValue);
      case 'clock': return renderClock(this, forecast);
      case 'curve': return renderCurve(this, forecast);
      case 'heatmap': return renderHeatmap(this, forecast);
      default: return renderRidge(this, forecast);
    }
  }

  // ---------- Layout "columns" ----------

  // Forecast of one day for the columns and ring layouts, in the unit of the scale.
  _dayData(item, maxValue) {
    const stateObj = this.hass.states[item.entity];
    const value = this._toScale(this._numericValue(stateObj, item.attribute), item.entity);
    return {
      ...item, value, label: this._getDayLabel(item.offset),
      ok: !isNaN(value),
      percent: isNaN(value) ? 0 : Math.max(0, this._barWidth(value, maxValue))
    };
  }

  _dayTitle(day) {
    return `${day.label}: ${day.ok ? `${this._formatNumberOnly(day.value)} ${this._scaleUnit()}` : this._localize('unavailable')}`;
  }

  _renderColumns(forecast, maxValue) {
    const days = forecast.map(item => this._dayData(item, maxValue));
    const digits = days.length > 7 ? 0 : 1;
    const actual = this._scaledValue('entity_actual_today');
    const shape = `shape-${this.config.bar_shape || 'rounded'}`;
    const fixed = this.config.bar_style === 'tiered' || (this.config.bar_style === 'gradient' && this.config.gradient_fixed);

    return html`
      <div class="columns ${days.length > 7 ? 'dense' : ''}" role="list" aria-label="${this._localize('forecast')}">
        ${days.map(day => {
          const info = this._scaledInfoAttribute(day.entity);
          let background;
          if (this.config.bar_style === 'solid') background = this._getThresholdColor(day.value);
          else if (this.config.bar_style === 'tiered') background = this._getTieredBackground(maxValue, 'to top');
          else background = `linear-gradient(to top, ${this.config.bar_color_start}, ${this.config.bar_color_end})`;
          return html`
            <div class="column ${day.offset === 0 ? 'today' : ''} ${day.ok ? '' : 'error'}" role="listitem" title="${this._dayTitle(day)}">
              <div class="column-value">${day.ok ? this._formatNumberOnly(day.value, digits) : '--'}</div>
              <div class="column-track ${shape} ${fixed ? 'fixed-gradient' : ''}">
                <div class="column-fill ${shape} type-${this.config.bar_type || 'smooth'}"
                     style="--bar-height: ${day.percent}%; --bar-bg: ${background}; --animation-time: ${this.config.animation_duration}"></div>
                ${!isNaN(info) ? html`<div class="column-marker" style="bottom: ${this._barWidth(info, maxValue)}%; background: ${this.config.attribute_color}"></div>` : ''}
                ${day.offset === 0 && !isNaN(actual) ? html`<div class="column-marker" style="bottom: ${this._barWidth(actual, maxValue)}%; background: ${this.config.actual_color}"></div>` : ''}
              </div>
              <div class="column-day">${day.label}</div>
            </div>`;
        })}
      </div>
      <div class="facts">
        ${this._renderFacts()}
        <span class="unit">${this._scaleUnit()}</span>
      </div>`;
  }

  // Actual and remaining value of today as text, for the columns and ring layouts.
  _renderFacts() {
    const facts = [
      ['entity_actual_today', this.config.actual_label || this._localize('actual'), this.config.actual_color],
      ['entity_remaining', this.config.remaining_label || this._localize('remaining'), null]
    ];
    return facts.filter(([key]) => this._entityId(key)).map(([key, label, color]) => {
      const entity = this._entityId(key);
      const value = this._numericValue(this.hass.states[entity], this._valueAttribute(key));
      const low = key === 'entity_remaining' && this.config.remaining_threshold !== null && value <= this.config.remaining_threshold;
      return html`
        <span class="fact">
          ${color ? html`<i style="background: ${color}"></i>` : ''}${label}
          <b style="${low ? `color: ${this.config.remaining_low_color_start}` : ''}">${isNaN(value) ? '--' : this._formatValue(value, entity)}</b>
        </span>`;
    });
  }

  // ---------- Layout "ring" ----------

  _ringSvg(percent, color, width) {
    const p = Math.max(0, Math.min(percent, 100));
    const radius = 50 - width / 2;
    return html`
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${svg`<circle class="ring-track" cx="50" cy="50" r="${radius}" stroke-width="${width}"></circle>`}
        ${p > 0 ? svg`<circle class="ring-fill" cx="50" cy="50" r="${radius}" stroke-width="${width}" stroke-linecap="${this.config.bar_shape === 'sharp' ? 'butt' : 'round'}"
          pathLength="100" stroke-dasharray="${p} 100" style="stroke: ${color}; --animation-time: ${this.config.animation_duration}"></circle>` : ''}
      </svg>`;
  }

  // Share of today's forecast already produced: from the actual sensor, else from the remaining one.
  _todayProgress(today) {
    if (!(today > 0)) return NaN;
    if (this._entityId('entity_actual_today')) return this._scaledValue('entity_actual_today') / today * 100;
    return Math.max(0, today - this._scaledValue('entity_remaining')) / today * 100;
  }

  _dayColor(value) {
    return this.config.bar_style === 'gradient' ? this.config.forecast_color : this._getThresholdColor(value);
  }

  _renderRing(forecast, maxValue) {
    const days = forecast.map(item => this._dayData(item, maxValue));
    const today = days.find(d => d.offset === 0);
    const others = days.filter(d => d !== today);
    const unit = this._scaleUnit();
    const hasProgress = this._entityId('entity_actual_today') || this._entityId('entity_remaining');

    let main = '';
    if (today) {
      const progress = this._todayProgress(today.value);
      const total = today.ok ? `${this._formatNumberOnly(today.value)} ${unit}` : '--';
      const headline = hasProgress ? (isNaN(progress) ? '--' : `${Math.round(progress)} %`) : (today.ok ? this._formatNumberOnly(today.value) : '--');
      main = html`
        <div class="ring-main">
          <div class="ring-big" title="${this._dayTitle(today)}">
            ${hasProgress ? this._ringSvg(progress || 0, this.config.actual_color, 11) : this._ringSvg(today.percent, this._dayColor(today.value), 11)}
            <div class="ring-center">
              <b>${headline}</b>
              <span>${hasProgress ? `${this._localize('of')} ${total}` : unit}</span>
            </div>
          </div>
          <div class="ring-side">
            <strong>${today.label}</strong>
            ${this._renderFacts()}
          </div>
        </div>`;
    }

    return html`
      ${main}
      ${others.length ? html`
        <div class="ring-days" role="list" aria-label="${this._localize('forecast')} (${unit})">
          ${others.map(day => html`
            <div class="ring-day" role="listitem" title="${this._dayTitle(day)}">
              <div class="ring-small">
                ${this._ringSvg(day.percent, this._dayColor(day.value), 12)}
                <div class="ring-center"><b>${day.ok ? this._formatNumberOnly(day.value, 0) : '--'}</b></div>
              </div>
              <span>${day.label}</span>
            </div>`)}
        </div>` : ''}`;
  }

  _getDayLabel(offset) {
    if (this.config.display_mode === 'date') return this._getDateLabel(offset);
    if (this.config.display_mode === 'date_weekday') return `${this._getDateLabel(offset)} (${this._getWeekdayName(offset)})`;
    if (this.config.display_mode === 'relative') return this._getRelativeLabel(offset);
    return this._getWeekdayName(offset);
  }

  _getWeekdayName(offset) {
    const locale = this.hass.locale?.language || 'en';
    const cacheKey = `weekday-${offset}-${locale}-${this.config.weekday_format}`;
    if (!this._weekdayCache[cacheKey]) {
      const date = new Date(); date.setDate(date.getDate() + offset);
      this._weekdayCache[cacheKey] = date.toLocaleDateString(locale, { weekday: this.config.weekday_format });
    }
    return this._weekdayCache[cacheKey];
  }

  _getDateLabel(offset) {
    const locale = this.hass.locale?.language || 'en';
    const cacheKey = `date-${offset}-${locale}-${this.config.date_format}`;
    if (!this._dateCache[cacheKey]) {
      const date = new Date(); date.setDate(date.getDate() + offset);
      this._dateCache[cacheKey] = date.toLocaleDateString(locale, { day: 'numeric', month: this.config.date_format === 'numeric' ? 'numeric' : 'short' });
    }
    return this._dateCache[cacheKey];
  }

  _getRelativeLabel(offset) {
    if (offset === 0) return this._localize('today');
    if (offset === 1) return this.config.relative_plus_one ? '+1d' : this._localize('tomorrow');
    return `+${offset}d`;
  }

  _getForecastMaxValue() {
    if (!this.hass || !this.config) return 100;

    const configMax = parseFloat(this.config.max_value);
    const extra = { bars: this.config.forecast_attribute, columns: this.config.forecast_attribute, range: this.config.range_high_attribute }[this.config.layout];
    // Actual production and the info attribute (e.g. estimate90) count as well, so they are never cut off.
    const values = [...FORECAST_KEYS, 'entity_actual_today']
      .flatMap(key => [this._scaledValue(key), key === 'entity_actual_today' ? NaN : this._scaledAttribute(this._entityId(key), extra)])
      .filter(v => !isNaN(v));

    const dataMax = values.length > 0 ? Math.max(...values) : 0;

    if (this.config.scale_mode === 'auto') {
      return dataMax > 0 ? this._roundUp5(dataMax) : 100;
    }

    if (!isNaN(configMax) && configMax > 0) {
      return Math.max(configMax, dataMax);
    }

    if (dataMax > 0) return this._roundUp5(dataMax);

    return 100;
  }

  _roundUp5(value) {
    if (value <= 0) return 5;  // fallback
    return Math.ceil(value / 5) * 5;
  }

  _barWidth(val, max) {
    if (max <= 0) return 0;
    return Math.min((val / max) * 100, 100);
  }


  static styles = [layoutStyles, css`
    .forecast-rows { display: grid; grid-template-columns: fit-content(45%) 1fr auto; row-gap: 0.4em; column-gap: 0.8em; padding: 1em; isolation: isolate; align-items: center; }
    .forecast-row { display: contents; }
    .forecast-row.error > * { opacity: 0.6; }
    .day { text-align: right; font-weight: bold; color: var(--primary-text-color); font-size: var(--pv-day-font-size, inherit); }
    .bar-container { width: 100%; height: 14px; background: var(--divider-color, #eee); border-radius: 7px; position: relative; overflow: visible; container-type: inline-size; }
    .bar-container.rtl { direction: rtl; }
    .bar-container.error { display: flex; align-items: center; justify-content: center; overflow: hidden; }
    
    .bar { height: 100%; border-radius: 7px; width: 0%; background: var(--bar-bg); animation: fill-bar var(--animation-time) ease-out forwards; }
    .bar-container.shape-sharp, .bar.shape-sharp { border-radius: 0; }
    .bar-container.fixed-gradient .bar { background-size: 100cqi; }
    .bar.blink { animation: fill-bar var(--animation-time) ease-out forwards, blink 1s infinite; }
    
    /* Bar Types */
    .bar.type-segmented {
      -webkit-mask-image: repeating-linear-gradient(to right, black 0, black 8px, transparent 8px, transparent 10px);
      mask-image: repeating-linear-gradient(to right, black 0, black 8px, transparent 8px, transparent 10px);
    }
    .bar.type-digital {
      -webkit-mask-image: repeating-linear-gradient(to right, black 0, black 3px, transparent 3px, transparent 4px);
      mask-image: repeating-linear-gradient(to right, black 0, black 3px, transparent 3px, transparent 4px);
    }

    .attribute-marker { position: absolute; top: 0; bottom: 0; width: 4px; background: var(--attr-color, #f39c12); opacity: 0.8; z-index: 5; transform: translateX(-50%); box-shadow: 0 0 4px rgba(0,0,0,0.4); border-radius: 2px; }
    .actual-marker { position: absolute; top: -2px; bottom: -2px; width: 3px; background: var(--actual-color, #8e44ad); z-index: 4; transform: translateX(-50%); border-radius: 2px; box-shadow: 0 0 3px rgba(0,0,0,0.4); }
    .remaining-dot { position: absolute; top: 50%; transform: translate(-50%, -50%); width: 10px; height: 10px; border-radius: 50%; background: var(--marker-color, #2c3e50); border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); z-index: 2; cursor: help; }
    .remaining-text-inside { position: absolute; bottom: 100%; left: 0; transform: translate(-50%, -2px); background: rgba(0, 0, 0, 0.7); color: white; border-radius: 3px; font-size: 0.65em; font-weight: bold; padding: 1px 4px; z-index: 10; pointer-events: none; white-space: nowrap; }
    .value { min-width: 4.5em; text-align: right; font-size: var(--pv-value-font-size, 0.85em); font-weight: bold; white-space: nowrap; color: var(--secondary-text-color); }
    .value.error { color: var(--error-color, #e74c3c); }
    .error-text { font-size: 0.7em; color: var(--error-color, #e74c3c); text-align: center; }
    .tooltip { position: absolute; top: -60px; left: 50%; transform: translateX(-50%); background: var(--card-background-color, white); border: 1px solid var(--divider-color, #eee); border-radius: 4px; padding: 8px; font-size: 0.8em; box-shadow: 0 2px 8px rgba(0,0,0,0.15); opacity: 0; pointer-events: none; transition: opacity 0.2s; z-index: 20; white-space: nowrap; color: var(--primary-text-color); }
    .bar-container:hover .tooltip { opacity: 1; }
    .tooltip-content { text-align: center; }

    /* Layouts "columns" and "ring" */
    .layout-columns, .layout-ring { padding: 1em; color: var(--primary-text-color); }
    .titled { padding-top: 0; }
    .columns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 0.6em; }
    .columns.dense { gap: 0.25em; }
    .column { display: flex; flex-direction: column; align-items: center; min-width: 0; text-align: center; }
    .column.error { opacity: 0.6; }
    .column-value { font-size: var(--pv-value-font-size, 0.85em); font-weight: bold; white-space: nowrap; margin-bottom: 0.35em; }
    .column-track { position: relative; width: 100%; max-width: 44px; height: 120px; background: var(--divider-color, #eee); border-radius: 8px; container-type: size; }
    .column-fill { position: absolute; left: 0; right: 0; bottom: 0; height: var(--bar-height); background: var(--bar-bg); border-radius: 8px; animation: grow-column var(--animation-time) ease-out; }
    .column-track.fixed-gradient .column-fill { background-size: 100% 100cqb; background-position: bottom; background-repeat: no-repeat; }
    .column-track.shape-sharp, .column-fill.shape-sharp { border-radius: 0; }
    .column-fill.type-segmented { -webkit-mask-image: repeating-linear-gradient(to top, black 0, black 8px, transparent 8px, transparent 10px); mask-image: repeating-linear-gradient(to top, black 0, black 8px, transparent 8px, transparent 10px); }
    .column-fill.type-digital { -webkit-mask-image: repeating-linear-gradient(to top, black 0, black 3px, transparent 3px, transparent 4px); mask-image: repeating-linear-gradient(to top, black 0, black 3px, transparent 3px, transparent 4px); }
    .column-marker { position: absolute; left: -3px; right: -3px; height: 3px; border-radius: 2px; transform: translateY(50%); box-shadow: 0 0 0 1px var(--card-background-color, white); }
    .column-day { font-size: var(--pv-day-font-size, 0.85em); color: var(--secondary-text-color); margin-top: 0.4em; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    .columns.dense .column-day { font-size: var(--pv-day-font-size, 0.7em); }
    .columns.dense .column-value { font-size: var(--pv-value-font-size, 0.75em); }
    .column.today .column-day { font-weight: bold; color: var(--primary-text-color); }
    .facts { display: flex; flex-wrap: wrap; gap: 0.2em 1.2em; margin-top: 0.8em; font-size: 0.85em; color: var(--secondary-text-color); }
    .fact b { color: var(--primary-text-color); white-space: nowrap; }
    .fact i { display: inline-block; width: 0.7em; height: 0.7em; border-radius: 50%; margin-right: 0.4em; }
    .facts .unit { margin-left: auto; }
    .ring-main { display: flex; align-items: center; justify-content: center; gap: 1.5em; }
    .ring-big { position: relative; width: 136px; flex: none; }
    .ring-side { display: flex; flex-direction: column; gap: 0.6em; min-width: 0; color: var(--secondary-text-color); font-size: 0.9em; }
    .ring-side strong { color: var(--primary-text-color); font-size: 1.15em; }
    .ring-side .fact b { display: block; font-size: 1.25em; }
    .ring-main svg, .ring-days svg { display: block; width: 100%; transform: rotate(-90deg); }
    .ring-track, .ring-fill { fill: none; }
    .ring-track { stroke: var(--divider-color, #eee); }
    .ring-fill { animation: grow-ring var(--animation-time) ease-out; }
    .ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .ring-big b { font-size: 1.8em; line-height: 1.2; }
    .ring-big span { font-size: 0.8em; color: var(--secondary-text-color); }
    .ring-days { display: grid; grid-template-columns: repeat(auto-fit, minmax(44px, 1fr)); gap: 0.8em 0.4em; margin-top: 1.2em; }
    .ring-main:empty + .ring-days, .ring-days:first-child { margin-top: 0; }
    .ring-day { display: flex; flex-direction: column; align-items: center; gap: 0.3em; min-width: 0; text-align: center; font-size: var(--pv-day-font-size, 0.8em); color: var(--secondary-text-color); }
    .ring-day > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    .ring-small { position: relative; width: 44px; color: var(--primary-text-color); }
    .ring-small b { font-size: 13px; }
    @keyframes grow-column { from { height: 0; } }
    @keyframes grow-ring { from { stroke-dasharray: 0 100; } }
    @media (prefers-reduced-motion: reduce) { .bar, .bar.blink { animation-duration: 0s; } .bar.blink { animation: fill-bar 0s forwards; } .column-fill, .ring-fill { animation: none; } }
    @keyframes fill-bar { to { width: var(--bar-width); } }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
    @media (max-width: 480px) { .forecast-rows { row-gap: 0.2em; padding: 0.5em; } .remaining-dot { width: 8px; height: 8px; border-width: 1px; } .remaining-text-inside { font-size: 0.6em; } .value { font-size: var(--pv-value-font-size, 0.75em); width: 3.5em; } .day { font-size: var(--pv-day-font-size, 0.85em); } .tooltip { top: -50px; font-size: 0.7em; } }
    @media (max-width: 320px) { .forecast-rows { row-gap: 0.1em; column-gap: 0.4em; padding: 0.3em; } .remaining-dot { width: 6px; height: 6px; border-width: 1px; } .remaining-text-inside { font-size: 0.55em; } }
  `];
}

// Guard against double registration (e.g. resource added twice).
if (!customElements.get('clock-pv-forecast-card-editor')) {
  customElements.define('clock-pv-forecast-card-editor', ClockPvForecastCardEditor);
}
if (!customElements.get('clock-pv-forecast-card')) {
  customElements.define('clock-pv-forecast-card', ClockPvForecastCard);
}
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'clock-pv-forecast-card')) {
  window.customCards.push({
    type: 'clock-pv-forecast-card',
    name: 'Clock PV Forecast Card',
    description: 'A solar forecast card displaying PV yield predictions',
    preview: false,
    documentationURL: 'https://github.com/dropqube/pv-forecast-card'
  });
}
