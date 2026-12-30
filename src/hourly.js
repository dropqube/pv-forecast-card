// Hourly values: where the course of a day comes from.

const localDay = offset => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toDateString(); };

// Add up [start, kWh] pairs of one day into 24 hours; null if the day has no pair.
function byHour(pairs, offset) {
  const day = localDay(offset);
  const hours = Array(24).fill(0);
  let found = false;
  for (const [start, energy] of pairs) {
    const date = new Date(start);
    if (date.toDateString() !== day || !Number.isFinite(energy)) continue;
    hours[date.getHours()] += energy;
    found = true;
  }
  return found ? hours : null;
}

// A Solcast site id as an attribute name, e.g. 1234_5678_9012_3456.
export const isSolcastSite = attribute => /^[0-9a-f]{4}(_[0-9a-f]{4}){3}$/i.test(attribute || '');

// Solcast:    detailedHourly or detailedForecast (half-hourly), lists with the average power in kW
// Open-Meteo: wh_period, an object { start: Wh }. fetchHourly() returns the same format.
// With several Solcast sites, detailedHourly_<site> and detailedForecast_<site> hold the values of one site.
export function hourlyFromAttributes(stateObj, offset, attribute) {
  const a = stateObj?.attributes;
  if (!a) return null;
  const find = suffix => [[a[`detailedHourly${suffix}`], 1], [a[`detailedForecast${suffix}`], 0.5]].find(([l]) => Array.isArray(l) && l.length);
  const site = attribute && find(`_${attribute}`);
  // Never pass off the hours of all sites as those of one site.
  if (!site && isSolcastSite(attribute)) return null;
  const list = site || find('');
  if (list) {
    const [entries, duration] = list;
    const read = field => byHour(entries.map(e => [e.period_start, parseFloat(e[field]) * duration]), offset);
    const value = read('pv_estimate');
    return value && { value, low: read('pv_estimate10'), high: read('pv_estimate90') };
  }
  if (a.wh_period && typeof a.wh_period === 'object') {
    const value = byHour(Object.entries(a.wh_period).map(([start, wh]) => [start, parseFloat(wh) / 1000]), offset);
    return value && { value, low: null, high: null };
  }
  return null;
}

// For sensors without hourly attributes. Forecast.Solar offers an action; any other integration
// that is selected as solar forecast in the energy dashboard answers energy/solar_forecast.
export async function fetchHourly(hass, entityId) {
  const { config_entry_id: entry, platform } = await hass.callWS({ type: 'config/entity_registry/get', entity_id: entityId });
  if (!entry) return null;
  if (platform === 'forecast_solar') {
    try {
      const result = await hass.callWS({
        type: 'call_service', domain: 'forecast_solar', service: 'get_forecast',
        service_data: { config_entry: entry, resolution: 'hourly' }, return_response: true
      });
      if (result.response?.wh_period) return { wh_period: result.response.wh_period };
    } catch { /* older Home Assistant without the action */ }
  }
  const all = await hass.callWS({ type: 'energy/solar_forecast' });
  return all[entry]?.wh_hours ? { wh_period: all[entry].wh_hours } : null;
}

// Production of today per hour from the history of an energy counter, in the unit of the sensor.
export async function fetchActualByHour(hass, entityId) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const history = await hass.callWS({
    type: 'history/history_during_period', start_time: start.toISOString(), entity_ids: [entityId],
    minimal_response: true, no_attributes: true, significant_changes_only: false
  });
  const hours = Array(24).fill(0);
  let last = null;
  for (const { s, lu } of history[entityId] || []) {
    const value = parseFloat(s);
    if (!Number.isFinite(value)) continue;
    const time = new Date(lu * 1000);
    // A drop means that the counter was reset. The first value only sets the starting point.
    if (last !== null && time >= start) hours[time.getHours()] += value >= last ? value - last : value;
    last = value;
  }
  return last === null ? null : hours;
}
