// Shared by the card and its editor.

// All supported forecast entity keys, in day order (today = offset 0).
export const FORECAST_KEYS = ['entity_today', 'entity_tomorrow', ...Array.from({ length: 11 }, (_, i) => `entity_day${i + 3}`)];

// Every layout with what it needs. hourly: draws the course of a day.
// todayOnly: shows today, further days are ignored.
export const LAYOUTS = {
  bars: {},
  columns: {},
  ring: {},
  range: {},
  suns: {},
  clock: { hourly: true, todayOnly: true },
  curve: { hourly: true, todayOnly: true },
  heatmap: { hourly: true },
  ridge: { hourly: true }
};

// Default of every option; an option missing in the card configuration has this value.
export const DEFAULTS = {
  layout: 'bars',
  forecast_color: null,
  range_low_attribute: 'estimate10',
  range_high_attribute: 'estimate90',
  best_hours: 3,
  show_sun: false,
  animation_duration: '1s',
  bar_color_start: '#3498db',
  bar_color_end: '#2ecc71',
  bar_style: 'gradient',
  bar_type: 'smooth',
  color_thresholds: [{ value: 0, color: '#e74c3c' }, { value: 10, color: '#f1c40f' }, { value: 20, color: '#2ecc71' }],
  remaining_color_start: '#999999',
  remaining_color_end: '#cccccc',
  remaining_threshold: null,
  remaining_low_color_start: '#e74c3c',
  remaining_low_color_end: '#e67e22',
  remaining_blink: false,
  max_value: 100,
  weekday_format: 'short',
  display_mode: 'weekday',
  date_format: 'short',
  relative_plus_one: false,
  day_column_width: '',
  entity_remaining: null,
  remaining_label: null,
  remaining_indicator: 'bar',
  remaining_inverted: false,
  marker_color: '#2c3e50',
  gradient_fixed: false,
  show_tooltips: false,
  scale_mode: null,
  forecast_attribute: null,
  show_attribute_value: false,
  attribute_color: '#f39c12',
  bar_shape: 'rounded',
  title: null,
  value_attribute: null,
  entity_actual_today: null,
  actual_label: null,
  actual_indicator: 'bar',
  actual_color: '#8e44ad',
  value_font_size: null,
  day_font_size: null
};

// Configuration with all defaults filled in, used by the card and its editor.
export function effectiveConfig(given) {
  const config = { ...DEFAULTS };
  // A cleared editor field arrives as undefined and must not override the default.
  for (const [key, value] of Object.entries(given)) if (value !== undefined) config[key] = value;
  // Unknown layouts fall back to the classic bars.
  if (!Object.keys(LAYOUTS).includes(config.layout)) config.layout = 'bars';
  // The bars keep their fixed scale. The newer layouts adapt to the data unless a maximum is given.
  if (!config.scale_mode) config.scale_mode = config.layout === 'bars' || given.max_value ? 'fixed' : 'auto';
  // 'daily' fills every bar, which would make the days of the other layouts look alike.
  if (config.scale_mode === 'daily' && config.layout !== 'bars') config.scale_mode = 'auto';
  if (!config.forecast_color) config.forecast_color = config.layout === 'ring' ? '#2ecc71' : '#f39c12';
  return config;
}
