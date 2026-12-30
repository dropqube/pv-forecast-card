## 🔆 pv-forecast-card
A compact and elegant **solar forecast card** for Home Assistant, displaying up to 13 days of PV yield predictions as **animated progress bars**, with **localized weekday labels** and customizable styling.

**Now with full Visual Editor support!** 🎨

Heavily inspired by [Clock Weather Card](https://github.com/pkissling/clock-weather-card)

![screengif_pvforecast](https://github.com/user-attachments/assets/54056e14-29ba-4e0b-95ca-0795044ea784)

---

**For 🇩🇪 GERMAN README scroll down**

---

### 🇬🇧 Installation

**I HEAVILY RECOMMEND INSTALLING THIS ViA HACS**

If you don't want to use HACS, here's the manual installation method:

1. **Download** the `clock_pv_forecast_card.js` file and save it to `/config/www/`.
2. **Register** the resource in `Settings → Dashboards → ⋮ → Resources`:
   * URL: `/local/clock_pv_forecast_card.js`
   * Type: `JavaScript Module`
3. **Add Card:** Go to your dashboard, click "Edit", "Add Card", and select **Custom: Clock PV Forecast Card**.

### ⚙️ Configuration
The card features a **Full Visual Editor**. You can configure everything directly in the UI, including styles and colors.

| Option | Type | Default | Description |
|:-----|:-----|:--------|:------------|
| `layout` | string | `bars` | `bars` (one row per day), `columns` (days side by side) or `ring` (progress of today plus small rings for the following days). See [Layouts](#layouts). |
| `title` | string | Optional | Card title shown in the header. |
| `entity_today` | string | Optional* | Sensor for today's forecast. *At least one forecast entity is required. |
| `entity_tomorrow` | string | Optional | Sensor for tomorrow's forecast. |
| `entity_day3` to `entity_day13` | string | Optional | Sensors for the following days (up to 13 days total). |
| `value_attribute` | string | Optional | Use this attribute as the bar value instead of the state (e.g. a Solcast site id). Falls back to the state if missing or not numeric. Applies to all entities. |
| `entity_remaining` | string | Optional | Sensor for remaining energy today. |
| `entity_actual_today` | string | Optional | Sensor for the actual production today. |
| `actual_indicator` | string | `bar` | `bar` (separate row) or `marker` (line inside today's bar). |
| `actual_label` | string | (localized) | Custom label for the actual row. |
| `actual_color` | string | `#8e44ad` | Color of the actual bar/marker. |
| `max_value` | number | `100` | Value (kWh) representing 100% bar width (in `fixed` mode). If a forecast is higher, the scale grows to that value. |
| `scale_mode` | string | `fixed` | `fixed`, `auto` (globally dynamic), or `daily` (per-row 100%). |
| `forecast_attribute` | string | Optional | Attribute name to show as a marker on the bar (e.g. `estimate10`). |
| `attribute_color` | string | `#f39c12` | Color of the attribute marker (Hex). |
| `display_mode` | string | `weekday` | `weekday`, `date`, `date_weekday` (e.g. 12.4. (Sat)), or `relative`. |
| `weekday_format` | string | `short` | `short` (Mon), `long` (Monday), `narrow` (M). |
| `date_format` | string | `short` | `short` (12. Jun) or `numeric` (12.6.). |
| `relative_plus_one` | boolean | `false` | Use `+1d` instead of "Tomorrow" in relative mode. |
| `bar_style` | string | `gradient` | `gradient`, `solid` (one color per value), or `tiered` (ranges). |
| `color_thresholds_manual` | string | Optional | **Visual Editor:** Define tiers as `0:red, 10:yellow, 25:green`. |
| `color_thresholds` | list | (default) | **YAML only:** List of value/color objects for thresholds. |
| `bar_type` | string | `smooth` | `smooth`, `segmented` (blocks), or `digital` (thin lines). |
| `bar_shape` | string | `rounded` | `rounded` (soft edges) or `sharp` (rectangular). |
| `gradient_fixed` | boolean | `false` | If `true`, the gradient spans 0-100% fixed width. |
| `animation_duration` | string | `1s` | Duration of the bar filling animation. |
| `day_column_width` | string | (auto) | Custom width for the day label column (e.g., `3em`). YAML only. |
| `value_font_size` | string | `0.85em` | Font size of the values on the right (e.g. `0.75em`, `12px`). |
| `day_font_size` | string | (inherit) | Font size of the day labels. |
| `show_tooltips` | boolean | `false` | Shows details and "last updated" on hover. |
| `bar_color_start` | string | `#3498db` | Start color of the gradient (Hex). |
| `bar_color_end` | string | `#2ecc71` | End color of the gradient (Hex). |
| `remaining_indicator`| string | `bar` | `bar` (separate row) or `marker` (dot inside today's bar). |
| `remaining_label` | string | (localized) | Custom label for the remaining energy. |
| `remaining_inverted` | boolean | `false` | If `true`, the marker counts down (Right-to-Left). Only affects `remaining_indicator: marker`. |
| `marker_color` | string | `#2c3e50` | Color of the remaining marker/dot (Hex). |
| `remaining_color_start` | string | `#999999` | Start color for the remaining bar. |
| `remaining_color_end` | string | `#cccccc` | End color for the remaining bar. |
| `remaining_threshold` | number | `null` | Threshold for low energy warning (kWh). |
| `remaining_blink` | boolean | `false` | Blink the bar if below threshold. |
| `remaining_low_color_start`| string | `#e74c3c` | Low warning color start. |
| `remaining_low_color_end` | string | `#e67e22` | Low warning color end. |

#### Layouts

![The layouts bars, columns and ring](docs/layouts.png)

`bars` is the default, so existing cards keep their look. All layouts use the same sensors and colors.

- **`columns`**: the actual production today is a line in today's column. From 8 days on, values are shown without decimals.
- **`ring`**: the large ring shows the share of today's forecast already produced, from `entity_actual_today` or, without it, from `entity_remaining`. With neither, it shows today's forecast on the common scale. `forecast_attribute` is not shown.
- `scale_mode: daily` works like `auto` in both. `actual_indicator`, `remaining_indicator`, `remaining_blink` and `show_tooltips` only apply to `bars`.

```yaml
type: custom:clock-pv-forecast-card
layout: ring
entity_today: sensor.energy_production_today
entity_tomorrow: sensor.energy_production_tomorrow
entity_actual_today: sensor.pv_energy_today
```

#### Units
Sensors in Wh, kWh and MWh can be mixed. The scale, `max_value` and `color_thresholds` use the unit of the forecast sensors, or kWh if those are mixed.

#### Example: Solid Colors (Thresholds) - YAML Mode
```yaml
type: custom:clock-pv-forecast-card
entity_today: sensor.energy_production_today
bar_style: solid
color_thresholds:
  - value: 20
    color: "#2ecc71" # Green
  - value: 10
    color: "#f1c40f" # Yellow
  - value: 0
    color: "#e74c3c" # Red

```

#### Example: Solcast second site via attribute (YAML only)
Each entity can also be written as an object with its own attribute. If the attribute is missing or not numeric, the state is used.
```yaml
type: custom:clock-pv-forecast-card
title: PV Forecast
entity_today:
  entity: sensor.solcast_pv_forecast_forecast_today
  attribute: 01fc_e58d_8bb6_4f7f
entity_tomorrow:
  entity: sensor.solcast_pv_forecast_forecast_tomorrow
  attribute: 01fc_e58d_8bb6_4f7f
entity_actual_today: sensor.pv_energy_today
actual_indicator: marker
```

---

## 🇩🇪 Installation & Konfiguration

**ICH EMPFEHLE DIE INSTALLATION ÜBER HACS**

### Installation (Manuell)

1. **Datei speichern**: Lade `clock_pv_forecast_card.js` herunter und speichere sie unter `/config/www/`.
2. **Ressource registrieren**: Gehe zu `Einstellungen → Dashboards → Ressourcen` und füge hinzu:
* URL: `/local/clock_pv_forecast_card.js`
* Typ: `JavaScript Modul`


3. **Karte hinzufügen**: Im Dashboard "Karte hinzufügen" klicken und **Custom: Clock PV Forecast Card** wählen.

### ⚙️ Konfiguration

Die Karte verfügt nun über einen **Vollständigen Visuellen Editor**. Alle Einstellungen, inklusive Stile und Farben, können bequem per Klick vorgenommen werden.

| Option | Typ | Standard | Beschreibung |
|:-----|:-----|:--------|:------------|
| `layout` | string | `bars` | `bars` (eine Zeile pro Tag), `columns` (Tage als Säulen nebeneinander) oder `ring` (Fortschritt von heute und kleine Ringe für die Folgetage). Siehe [Darstellungen](#darstellungen). |
| `title` | string | Optional | Kartentitel in der Kopfzeile. |
| `entity_today` | string | Optional* | Sensor für die heutige Prognose. *Mindestens eine Prognose-Entität ist Pflicht. |
| `entity_tomorrow` | string | Optional | Sensor für die morgige Prognose. |
| `entity_day3` bis `entity_day13` | string | Optional | Sensoren für die Folgetage (bis zu 13 Tage). |
| `value_attribute` | string | Optional | Attribut statt Zustand als Balkenwert (z. B. Solcast-Standort-ID). Fällt auf den Zustand zurück, wenn es fehlt oder keine Zahl ist. Gilt für alle Entitäten. |
| `entity_remaining` | string | Optional | Sensor für den verbleibenden Ertrag heute. |
| `entity_actual_today` | string | Optional | Sensor für den tatsächlichen Ertrag heute. |
| `actual_indicator` | string | `bar` | `bar` (eigene Zeile) oder `marker` (Linie im heutigen Balken). |
| `actual_label` | string | (lokal) | Eigene Beschriftung für den Ist-Wert. |
| `actual_color` | string | `#8e44ad` | Farbe von Ist-Balken bzw. -Marker. |
| `max_value` | Zahl | `100` | Maximalwert für 100% Balkenbreite (im `fixed` Modus). Liegt eine Prognose darüber, wächst die Skala mit. |
| `scale_mode` | string | `fixed` | `fixed`, `auto` (global dynamisch) oder `daily` (pro Zeile 100%). |
| `forecast_attribute` | string | Optional | Name des Attributs, das als Marker angezeigt werden soll (z.B. `estimate10`). |
| `attribute_color` | string | `#f39c12` | Farbe des Attribut-Markers (Hex). |
| `display_mode` | string | `weekday` | `weekday` (Mo), `date` (12.6.), `date_weekday` (12.4. (Sa.)), `relative` (Heute). |
| `weekday_format` | string | `short` | `short` (Mo), `long` (Montag), `narrow` (M). |
| `date_format` | string | `short` | `short` (12. Jun) oder `numeric` (12.6.). |
| `relative_plus_one` | boolean | `false` | Nutzt `+1d` statt "Morgen" im Relativ-Modus. |
| `bar_style` | string | `gradient` | `gradient` (Verlauf), `solid` (Einzelfarbe) oder `tiered` (Segmente). |
| `color_thresholds_manual` | string | Optional | **Editor:** Schwellenwerte als `0:red, 10:yellow, 25:green`. |
| `color_thresholds` | Liste | (Standard) | **Nur YAML:** Liste von Wert/Farb-Objekten für Schwellenwerte. |
| `bar_type` | string | `smooth` | `smooth` (gefüllt), `segmented` (Blöcke) oder `digital` (Linien). |
| `bar_shape` | string | `rounded` | `rounded` (Abgerundet) oder `sharp` (Rechteckig). |
| `gradient_fixed` | boolean | `false` | Wenn `true`, spannt der Verlauf über 0-100% Breite. |
| `animation_duration` | string | `1s` | Dauer der Balken-Animation. |
| `day_column_width` | string | (auto) | Eigene Breite für die Tages-Spalte (z.B. `3em`). Nur YAML. |
| `value_font_size` | string | `0.85em` | Schriftgröße der Werte rechts (z. B. `0.75em`, `12px`). |
| `day_font_size` | string | (geerbt) | Schriftgröße der Tagesbeschriftung. |
| `show_tooltips` | boolean | `false` | Zeigt Details beim Mouseover. |
| `bar_color_start` | string | `#3498db` | Startfarbe des Verlaufs (Hex). |
| `bar_color_end` | string | `#2ecc71` | Endfarbe des Verlaufs (Hex). |
| `remaining_indicator` | string | `bar` | `bar` (eigene Zeile) oder `marker` (Punkt im Balken). |
| `remaining_label` | string | (lokal) | Eigene Beschriftung für den Restwert. |
| `remaining_inverted` | boolean | `false` | `true` = Countdown-Modus (Rechts nach Links). Wirkt nur bei `remaining_indicator: marker`. |
| `marker_color` | string | `#2c3e50` | Farbe des Restwert-Markers (Hex). |
| `remaining_color_start` | string | `#999999` | Startfarbe für den Restwert-Balken. |
| `remaining_color_end` | string | `#cccccc` | Endfarbe für den Restwert-Balken. |
| `remaining_threshold` | Zahl | `null` | Schwellenwert für niedrigen Ertrag (kWh). |
| `remaining_blink` | boolean | `false` | Balken blinkt, wenn unter Schwellenwert. |
| `remaining_low_color_start`| string | `#e74c3c` | Warnfarbe Start. |
| `remaining_low_color_end` | string | `#e67e22` | Warnfarbe Ende. |

#### Darstellungen

`bars` ist der Standard, bestehende Karten behalten also ihr Aussehen. Alle Darstellungen nutzen dieselben Sensoren und Farben. Ein Bild steht oben unter [Layouts](#layouts).

- **`columns`**: Der tatsächliche Ertrag heute erscheint als Linie in der heutigen Säule. Ab 8 Tagen entfallen die Nachkommastellen.
- **`ring`**: Der große Ring zeigt, welcher Anteil der heutigen Prognose schon erzeugt ist, berechnet aus `entity_actual_today` oder ersatzweise aus `entity_remaining`. Ohne beide zeigt er die heutige Prognose auf der gemeinsamen Skala. `forecast_attribute` wird nicht angezeigt.
- `scale_mode: daily` wirkt in beiden wie `auto`. `actual_indicator`, `remaining_indicator`, `remaining_blink` und `show_tooltips` gelten nur für `bars`.

```yaml
type: custom:clock-pv-forecast-card
layout: columns
entity_today: sensor.energy_production_today
entity_tomorrow: sensor.energy_production_tomorrow
```

#### Einheiten
Sensoren in Wh, kWh und MWh dürfen gemischt werden. Skala, `max_value` und `color_thresholds` gelten in der Einheit der Prognose-Sensoren, bei gemischten Einheiten in kWh.

#### Beispiel: Countdown-Marker (Visuell einstellbar)

Nutze diese Einstellung, um den verbleibenden Ertrag als "Countdown" im heutigen Balken anzuzeigen.

```yaml
type: custom:clock-pv-forecast-card
entity_today: sensor.pv_forecast_today
entity_remaining: sensor.pv_remaining
remaining_indicator: marker
remaining_inverted: true

```

---

### Development
Edit `src/clock_pv_forecast_card.js`, never the built `clock_pv_forecast_card.js` in the root. `npm ci` and `npx playwright install chromium` set things up, `npm test` builds the card and runs the tests. They also compare the `bars` layout with the released v2.1.0, markup and pixels.

**License:** GPL-3.0

**Inspiration:** [Clock Weather Card](https://github.com/pkissling/clock-weather-card)
