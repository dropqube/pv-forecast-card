## 🔆 pv-forecast-card
A compact and elegant **solar forecast card** for Home Assistant, displaying up to 13 days of PV yield predictions as **animated progress bars** or in **eight more views**, with **localized weekday labels** and customizable styling.

Heavily inspired by [Clock Weather Card](https://github.com/pkissling/clock-weather-card)

![screengif_pvforecast](https://github.com/user-attachments/assets/54056e14-29ba-4e0b-95ca-0795044ea784)

---

**For 🇩🇪 GERMAN README [click here](#-version-3-das-ist-neu)**

---

## 🎉 Version 3: what's new

> [!IMPORTANT]
> **All previous styles are still there.** Bars remain the default, with gradient, color tiers, blocks, digital lines, markers and every other option. If you change nothing, your card stays as it is.

**Eight new views**, selected with one click in the editor or with `layout` in YAML:

| **Bars** `bars`<br>The classic, unchanged default<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/bars.png" alt="Bars" width="260"> | **Columns** `columns`<br>The days side by side<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/columns.png" alt="Columns" width="260"> | **Ring** `ring`<br>Progress of today and an outlook<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ring.png" alt="Ring" width="260"> |
|:--|:--|:--|
| **Range** `range`<br>Low to high estimate per day<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/range.png" alt="Range" width="260"> | **Suns** `suns`<br>The larger, the higher the yield<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/suns.png" alt="Suns" width="260"> | **Sun clock** `clock`<br>Today on a 24-hour dial with the best hours<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/clock.png" alt="Sun clock" width="260"> |
| **Day curve** `curve`<br>Forecast and actual production<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/curve.png" alt="Day curve" width="260"> | **Heatmap** `heatmap`<br>Days by hours, good for planning<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/heatmap.png" alt="Heatmap" width="260"> | **Mountains** `ridge`<br>The course of each day<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ridge.png" alt="Mountains" width="260"> |

**A new editor.** Pick the view first; then only the settings that have an effect there are shown. Colors have a color picker. Settings of other views are kept, so you can switch back and forth.

**Eleven languages** for the card and the editor: Czech, Dutch, English, French, German, Italian, Polish, Portuguese, Brazilian Portuguese, Spanish and Swedish. The language comes from your Home Assistant profile; any other language shows English texts. Found a wrong or odd wording? The texts are in [`src/translations`](src/translations), corrections are welcome.

<img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/editor.png" alt="The new editor" width="640">

### Does anything break?

No option was removed or renamed, and no configuration has to be changed. A few things can look different after the update:

- **Bars may get shorter** if today's actual production or the `forecast_attribute` is higher than every forecast and `max_value`. They used to be cut off at 100 %; now the scale grows.
- **`scale_mode: daily` with `entity_actual_today`:** the actual row now uses the same scale as today's row.
- **Mixed Wh and kWh sensors** are now converted. If you worked around this with `max_value` or `color_thresholds`, check those values. Cards whose forecast sensors all use the same unit keep their scale.
- **Numbers** follow the number format of your Home Assistant profile, no longer only the language.
- **Long day labels** wrap if they need more than 45 % of the card width.

After updating, clear the browser cache if you do not see the new editor. All changes are in the [changelog](CHANGELOG.md).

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
Everything can be set in the visual editor. The table lists the YAML names.

| Option | Type | Default | Description |
|:-----|:-----|:--------|:------------|
| `layout` | string | `bars` | `bars`, `columns`, `ring`, `range`, `suns`, `clock`, `curve`, `heatmap` or `ridge`. See [Views and their data](#views-and-their-data). |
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
| `scale_mode` | string | `fixed` / `auto` | `fixed`, `auto` (highest value shown) or `daily` (per-row 100%, `bars` only). Default: `fixed` for `bars` or if `max_value` is set, otherwise `auto`. |
| `forecast_color` | string | (per view) | Forecast color in all views except `bars` and `columns`. |
| `best_hours` | number | `3` | `clock`: how many hours in a row to mark. `0` turns the mark off. |
| `range_low_attribute` | string | `estimate10` | `range`: attribute with the low value. |
| `range_high_attribute` | string | `estimate90` | `range`: attribute with the high value. |
| `forecast_attribute` | string | Optional | Attribute name to show as a marker on the bar (e.g. `estimate10`). |
| `attribute_color` | string | `#f39c12` | Color of the attribute marker (Hex). |
| `display_mode` | string | `weekday` | `weekday`, `date`, `date_weekday` (e.g. 12.4. (Sat)), or `relative`. |
| `weekday_format` | string | `short` | `short` (Mon), `long` (Monday), `narrow` (M). |
| `date_format` | string | `short` | `short` (12. Jun) or `numeric` (12.6.). |
| `relative_plus_one` | boolean | `false` | Use `+1d` instead of "Tomorrow" in relative mode. |
| `bar_style` | string | `gradient` | `gradient`, `solid` (one color per value), or `tiered` (ranges). |
| `color_thresholds` | list | (default) | List of value/color objects for thresholds. |
| `bar_type` | string | `smooth` | `smooth`, `segmented` (blocks), or `digital` (thin lines). |
| `bar_shape` | string | `rounded` | `rounded` (soft edges) or `sharp` (rectangular). |
| `gradient_fixed` | boolean | `false` | If `true`, the gradient spans 0-100% fixed width. |
| `animation_duration` | string | `1s` | Duration of the bar filling animation. |
| `day_column_width` | string | (auto) | Custom width for the day label column (e.g., `3em`). |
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

#### Views and their data

| View | Needs |
|:--|:--|
| `bars`, `columns`, `ring`, `suns` | Daily forecast sensors |
| `range` | Daily sensors with attributes for a low and a high value, e.g. `estimate10` and `estimate90` from Solcast |
| `clock`, `curve` | Hourly values for today |
| `heatmap`, `ridge` | Hourly values for every day shown |

**Where hourly values come from**
- **Solcast**: attributes `detailedHourly` or `detailedForecast`. Days 3 to 7 have to be enabled in the integration. If `value_attribute` is a site id, the hours of that site are used. See [several roof sides](#example-several-roof-sides-with-solcast).
- **Open-Meteo Solar Forecast**: attribute `wh_period`.
- **Forecast.Solar**: the card asks the action `forecast_solar.get_forecast`.
- **Other integrations**: they work if they are selected as solar forecast in the energy dashboard.

`ring` takes the progress from `entity_actual_today` or, without it, from `entity_remaining`. `curve` draws the actual production from the history of `entity_actual_today`, an energy counter that starts at 0 every day.

```yaml
type: custom:clock-pv-forecast-card
layout: clock
entity_today: sensor.solcast_pv_forecast_forecast_today
entity_actual_today: sensor.pv_energy_today
best_hours: 4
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

#### Example: Several roof sides with Solcast
Add one card per site, all with the same sensors, and set `value_attribute` to the site id, with `_` instead of `-`. This works in every view except `range`, which needs `range_low_attribute: estimate10_<site id>` and `range_high_attribute: estimate90_<site id>` as well.
```yaml
type: custom:clock-pv-forecast-card
title: East
layout: heatmap
entity_today: sensor.solcast_pv_forecast_forecast_today
entity_tomorrow: sensor.solcast_pv_forecast_forecast_tomorrow
value_attribute: 01fc_e58d_8bb6_4f7f
```
> [!IMPORTANT]
> **Only if you have several Solcast sites and show them separately (site id in `value_attribute`): please change one setting in Solcast.**
> The views `clock`, `curve`, `heatmap` and `ridge` need the attribute **“Detailed by site”**. It is **off by default**.
>
> 1. Open `Settings → Devices & services → Solcast PV Forecast → Configure`.
> 2. Enable **“Detailed by site”** in addition to the attributes that are already on. “By site” and “Hourly detail” or “Half-hourly detail” have to stay on.
>
> Without it, these four views show “No hourly values available for these sensors”. **With only one site, or if you show the total of all sites, you do not have to change anything.** The other views are not affected.

---

## 🎉 Version 3: das ist neu

> [!IMPORTANT]
> **Alle bisherigen Styles gibt es weiterhin.** Die Balken bleiben der Standard, mit Farbverlauf, Farbstufen, Blöcken, digitalen Linien, Markern und allen anderen Optionen. Wer nichts ändert, behält seine Karte, wie sie ist.

**Acht neue Ansichten**, wählbar per Klick im Editor oder mit `layout` in YAML:

| **Balken** `bars`<br>Der Klassiker, unverändert Standard<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/bars.png" alt="Balken" width="260"> | **Säulen** `columns`<br>Die Tage nebeneinander<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/columns.png" alt="Säulen" width="260"> | **Tagesring** `ring`<br>Fortschritt von heute und Ausblick<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ring.png" alt="Tagesring" width="260"> |
|:--|:--|:--|
| **Spannweite** `range`<br>Vorsichtiger bis optimistischer Wert<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/range.png" alt="Spannweite" width="260"> | **Sonnen** `suns`<br>Je größer, desto mehr Ertrag<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/suns.png" alt="Sonnen" width="260"> | **Sonnenuhr** `clock`<br>Heute als 24-Stunden-Zifferblatt mit den besten Stunden<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/clock.png" alt="Sonnenuhr" width="260"> |
| **Tageskurve** `curve`<br>Prognose und tatsächlicher Ertrag<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/curve.png" alt="Tageskurve" width="260"> | **Heatmap** `heatmap`<br>Tage mal Stunden, gut zum Planen<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/heatmap.png" alt="Heatmap" width="260"> | **Bergkette** `ridge`<br>Der Verlauf jedes Tages<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ridge.png" alt="Bergkette" width="260"> |

**Ein neuer Editor.** Zuerst wählst du die Ansicht, danach erscheinen nur die Einstellungen, die dort wirken. Farben haben einen Farbwähler. Einstellungen anderer Ansichten bleiben gespeichert, du kannst also hin und her wechseln.

**Elf Sprachen** für Card und Editor: Deutsch, Englisch, Französisch, Italienisch, Niederländisch, Polnisch, Portugiesisch, brasilianisches Portugiesisch, Schwedisch, Spanisch und Tschechisch. Die Sprache kommt aus deinem Home-Assistant-Profil, bei allen anderen Sprachen erscheinen englische Texte. Etwas klingt falsch? Die Texte liegen in [`src/translations`](src/translations), Korrekturen sind willkommen.

### Muss ich etwas umstellen?

Nein. Keine Option wurde entfernt oder umbenannt, und keine Konfiguration muss angepasst werden. Einiges kann nach dem Update aber anders aussehen:

- **Balken können kürzer werden**, wenn der heutige Ertrag oder das `forecast_attribute` über allen Prognosen und über `max_value` liegt. Bisher wurde bei 100 % abgeschnitten, jetzt wächst die Skala mit.
- **`scale_mode: daily` mit `entity_actual_today`:** Die Ist-Zeile nutzt jetzt dieselbe Skala wie die Zeile von heute.
- **Gemischte Sensoren in Wh und kWh** werden jetzt umgerechnet. Wer das bisher über `max_value` oder `color_thresholds` ausgeglichen hat, sollte diese Werte prüfen. Haben alle Prognose-Sensoren dieselbe Einheit, bleibt die Skala gleich.
- **Zahlen** folgen dem Zahlenformat im Home-Assistant-Profil, nicht mehr nur der Sprache.
- **Lange Tagesbeschriftungen** brechen um, wenn sie mehr als 45 % der Kartenbreite brauchen.

Erscheint der neue Editor nach dem Update nicht, leere den Browser-Cache. Alle Änderungen stehen im [Changelog](CHANGELOG.md).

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

Alles lässt sich im visuellen Editor einstellen. Die Tabelle nennt die Namen für YAML.

| Option | Typ | Standard | Beschreibung |
|:-----|:-----|:--------|:------------|
| `layout` | string | `bars` | `bars`, `columns`, `ring`, `range`, `suns`, `clock`, `curve`, `heatmap` oder `ridge`. Siehe [Ansichten und ihre Daten](#ansichten-und-ihre-daten). |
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
| `scale_mode` | string | `fixed` / `auto` | `fixed`, `auto` (höchster angezeigter Wert) oder `daily` (pro Zeile 100%, nur `bars`). Standard: `fixed` bei `bars` oder gesetztem `max_value`, sonst `auto`. |
| `forecast_color` | string | (je Ansicht) | Farbe der Prognose in allen Ansichten außer `bars` und `columns`. |
| `best_hours` | Zahl | `3` | `clock`: Anzahl der markierten Stunden am Stück. `0` schaltet die Markierung aus. |
| `range_low_attribute` | string | `estimate10` | `range`: Attribut mit dem vorsichtigen Wert. |
| `range_high_attribute` | string | `estimate90` | `range`: Attribut mit dem optimistischen Wert. |
| `forecast_attribute` | string | Optional | Name des Attributs, das als Marker angezeigt werden soll (z.B. `estimate10`). |
| `attribute_color` | string | `#f39c12` | Farbe des Attribut-Markers (Hex). |
| `display_mode` | string | `weekday` | `weekday` (Mo), `date` (12.6.), `date_weekday` (12.4. (Sa.)), `relative` (Heute). |
| `weekday_format` | string | `short` | `short` (Mo), `long` (Montag), `narrow` (M). |
| `date_format` | string | `short` | `short` (12. Jun) oder `numeric` (12.6.). |
| `relative_plus_one` | boolean | `false` | Nutzt `+1d` statt "Morgen" im Relativ-Modus. |
| `bar_style` | string | `gradient` | `gradient` (Verlauf), `solid` (Einzelfarbe) oder `tiered` (Segmente). |
| `color_thresholds` | Liste | (Standard) | Liste von Wert/Farb-Objekten für Schwellenwerte. |
| `bar_type` | string | `smooth` | `smooth` (gefüllt), `segmented` (Blöcke) oder `digital` (Linien). |
| `bar_shape` | string | `rounded` | `rounded` (Abgerundet) oder `sharp` (Rechteckig). |
| `gradient_fixed` | boolean | `false` | Wenn `true`, spannt der Verlauf über 0-100% Breite. |
| `animation_duration` | string | `1s` | Dauer der Balken-Animation. |
| `day_column_width` | string | (auto) | Eigene Breite für die Tages-Spalte (z.B. `3em`). |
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

#### Ansichten und ihre Daten

| Ansicht | Braucht |
|:--|:--|
| `bars`, `columns`, `ring`, `suns` | Tagessensoren der Prognose |
| `range` | Tagessensoren mit Attributen für einen niedrigen und einen hohen Wert, z. B. `estimate10` und `estimate90` von Solcast |
| `clock`, `curve` | Stundenwerte für heute |
| `heatmap`, `ridge` | Stundenwerte für jeden gezeigten Tag |

**Woher die Stundenwerte kommen**
- **Solcast**: Attribute `detailedHourly` oder `detailedForecast`. Die Tage 3 bis 7 müssen in der Integration aktiviert sein. Steht in `value_attribute` eine Standort-ID, gelten die Stundenwerte dieses Standorts. Siehe [mehrere Dachseiten](#beispiel-mehrere-dachseiten-mit-solcast).
- **Open-Meteo Solar Forecast**: Attribut `wh_period`.
- **Forecast.Solar**: Die Karte fragt die Aktion `forecast_solar.get_forecast`.
- **Andere Integrationen**: Sie funktionieren, wenn sie im Energie-Dashboard als Solarprognose ausgewählt sind.

`ring` berechnet den Fortschritt aus `entity_actual_today` oder ersatzweise aus `entity_remaining`. `curve` zeichnet den tatsächlichen Ertrag aus dem Verlauf von `entity_actual_today`, einem Energiezähler, der jeden Tag bei 0 beginnt.

```yaml
type: custom:clock-pv-forecast-card
layout: heatmap
entity_today: sensor.solcast_pv_forecast_prognose_heute
entity_tomorrow: sensor.solcast_pv_forecast_prognose_morgen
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

#### Beispiel: Mehrere Dachseiten mit Solcast
Lege pro Standort eine Karte mit denselben Sensoren an und trage in `value_attribute` die Standort-ID ein, mit `_` statt `-`. Das geht in jeder Ansicht. Nur `range` braucht zusätzlich `range_low_attribute: estimate10_<Standort-ID>` und `range_high_attribute: estimate90_<Standort-ID>`.
```yaml
type: custom:clock-pv-forecast-card
title: Ost
layout: heatmap
entity_today: sensor.solcast_pv_forecast_prognose_heute
entity_tomorrow: sensor.solcast_pv_forecast_prognose_morgen
value_attribute: 01fc_e58d_8bb6_4f7f
```
> [!IMPORTANT]
> **Nur wenn du mehrere Solcast-Standorte hast und sie getrennt anzeigst (Standort-ID in `value_attribute`): Bitte ändere eine Einstellung in Solcast.**
> Die Ansichten `clock`, `curve`, `heatmap` und `ridge` brauchen das Attribut **„Detailliert nach Standort“**. Es ist **ab Werk ausgeschaltet**.
>
> 1. Öffne `Einstellungen → Geräte & Dienste → Solcast PV Forecast → Konfigurieren`.
> 2. Aktiviere **„Detailliert nach Standort“** zusätzlich zu den bereits aktiven Attributen. „Nach Standort“ und die stündlichen oder halbstündlichen Details müssen aktiv bleiben.
>
> Ohne diese Einstellung zeigen die vier Ansichten „Für diese Sensoren gibt es keine Stundenwerte“. **Mit nur einem Standort oder wenn du die Summe aller Standorte anzeigst, musst du nichts umstellen.** Die übrigen Ansichten sind nicht betroffen.

---

### Development
Edit the files in `src/`, never the built `clock_pv_forecast_card.js` in the root. `npm ci` and `npx playwright install chromium` set things up, `npm test` builds the card and runs the tests. They compare the bars with the released v2.1.0, markup and pixels, and check that the editor shows exactly the options that have an effect in each view.

**License:** GPL-3.0

**Inspiration:** [Clock Weather Card](https://github.com/pkissling/clock-weather-card)
