# Changelog

## 2.2.0

### New
- Option `layout` with `columns` and `ring`. The default is `bars`, so existing cards keep their look.
- The card brings its own copy of Lit and no longer takes it from inside Home Assistant.

### Fixed
- Actual production above every forecast is no longer cut off at 100 %.
- With `scale_mode: daily`, the actual bar uses the same scale as today's row.
- A `forecast_attribute` above the forecast (e.g. `estimate90`) is no longer cut off in the `fixed` and `auto` modes.
- Sensors in Wh, kWh and MWh can be mixed.
- Tooltips of the actual and remaining rows no longer say "Forecast".
- Numbers follow the number format set in the Home Assistant user profile.
- Editor: colors such as `rgb(1, 2, 3)` work in the color tiers, and clearing a field restores its default at once.
- Long day labels wrap on narrow cards instead of squeezing the bar.
- Animations respect the system setting for reduced motion.
- README: the Solcast attribute is called `estimate10`, not `pv_estimate10`.

### What may look different
Bars get shorter if the actual production or the `forecast_attribute` is higher than every forecast and `max_value`, because the scale now includes them. Numbers change if the number format in the user profile differs from the language. Day labels wrap if they need more than 45 % of the card width.
