# Changelog

## 3.0.2

Only texts, the card works exactly like 3.0.1. The README included in 3.0.1 did not make clear who has to change a setting in Solcast. / Nur Texte, die Karte funktioniert genau wie 3.0.1. In der README von 3.0.1 war nicht klar, wer in Solcast etwas umstellen muss.

> [!IMPORTANT]
> **Only if you have several Solcast sites and show them separately (site id in `value_attribute`): please change one setting in Solcast.**
> The views `clock`, `curve`, `heatmap` and `ridge` have needed the attribute **“Detailed by site”** since 3.0.1. It is **off by default**.
>
> 1. Open `Settings → Devices & services → Solcast PV Forecast → Configure`.
> 2. Enable **“Detailed by site”** in addition to the attributes that are already on. “By site” and “Hourly detail” or “Half-hourly detail” have to stay on.
>
> Without it, these four views show “No hourly values available for these sensors”. **With only one site, or if you show the total of all sites, you do not have to change anything.** The other views are not affected.

> [!IMPORTANT]
> **Nur wenn du mehrere Solcast-Standorte hast und sie getrennt anzeigst (Standort-ID in `value_attribute`): Bitte ändere eine Einstellung in Solcast.**
> Die Ansichten `clock`, `curve`, `heatmap` und `ridge` brauchen seit 3.0.1 das Attribut **„Detailliert nach Standort“**. Es ist **ab Werk ausgeschaltet**.
>
> 1. Öffne `Einstellungen → Geräte & Dienste → Solcast PV Forecast → Konfigurieren`.
> 2. Aktiviere **„Detailliert nach Standort“** zusätzlich zu den bereits aktiven Attributen. „Nach Standort“ und die stündlichen oder halbstündlichen Details müssen aktiv bleiben.
>
> Ohne diese Einstellung zeigen die vier Ansichten „Für diese Sensoren gibt es keine Stundenwerte“. **Mit nur einem Standort oder wenn du die Summe aller Standorte anzeigst, musst du nichts umstellen.** Die übrigen Ansichten sind nicht betroffen.

## 3.0.1

> [!IMPORTANT]
> **Only if you have several Solcast sites and show them separately (site id in `value_attribute`): please change one setting in Solcast.**
> The views `clock`, `curve`, `heatmap` and `ridge` now need the attribute **“Detailed by site”**. It is **off by default**.
>
> 1. Open `Settings → Devices & services → Solcast PV Forecast → Configure`.
> 2. Enable **“Detailed by site”** in addition to the attributes that are already on. “By site” and “Hourly detail” or “Half-hourly detail” have to stay on.
>
> Without it, these four views show “No hourly values available for these sensors”. **With only one site, or if you show the total of all sites, you do not have to change anything.** The other views are not affected.

> [!IMPORTANT]
> **Nur wenn du mehrere Solcast-Standorte hast und sie getrennt anzeigst (Standort-ID in `value_attribute`): Bitte ändere eine Einstellung in Solcast.**
> Die Ansichten `clock`, `curve`, `heatmap` und `ridge` brauchen jetzt das Attribut **„Detailliert nach Standort“**. Es ist **ab Werk ausgeschaltet**.
>
> 1. Öffne `Einstellungen → Geräte & Dienste → Solcast PV Forecast → Konfigurieren`.
> 2. Aktiviere **„Detailliert nach Standort“** zusätzlich zu den bereits aktiven Attributen. „Nach Standort“ und die stündlichen oder halbstündlichen Details müssen aktiv bleiben.
>
> Ohne diese Einstellung zeigen die vier Ansichten „Für diese Sensoren gibt es keine Stundenwerte“. **Mit nur einem Standort oder wenn du die Summe aller Standorte anzeigst, musst du nichts umstellen.** Die übrigen Ansichten sind nicht betroffen.

### Fixed

- **Several Solcast sites:** `clock`, `curve`, `heatmap` and `ridge` now show the hours of the site whose id is set in `value_attribute` (or in the `attribute` of an entity). Until now they always showed the hours of all sites together.
- The editor offers `value_attribute` in every view.

## 3.0.0

**All previous styles are still available.** Bars remain the default, no option was removed or renamed, and no configuration has to be changed.

### New: eight views

| **Bars** `bars`<br>The classic, unchanged default<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/bars.png" alt="Bars" width="260"> | **Columns** `columns`<br>The days side by side<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/columns.png" alt="Columns" width="260"> | **Ring** `ring`<br>Progress of today and an outlook<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ring.png" alt="Ring" width="260"> |
|:--|:--|:--|
| **Range** `range`<br>Low to high estimate per day<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/range.png" alt="Range" width="260"> | **Suns** `suns`<br>The larger, the higher the yield<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/suns.png" alt="Suns" width="260"> | **Sun clock** `clock`<br>Today on a 24-hour dial with the best hours<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/clock.png" alt="Sun clock" width="260"> |
| **Day curve** `curve`<br>Forecast and actual production<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/curve.png" alt="Day curve" width="260"> | **Heatmap** `heatmap`<br>Days by hours, good for planning<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/heatmap.png" alt="Heatmap" width="260"> | **Mountains** `ridge`<br>The course of each day<br><img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/ridge.png" alt="Mountains" width="260"> |

Select them in the editor or with `layout`. `clock`, `curve`, `heatmap` and `ridge` need hourly values, which the card reads from Solcast, Open-Meteo, Forecast.Solar and integrations selected in the energy dashboard.

### New: the editor

<img src="https://raw.githubusercontent.com/dropqube/pv-forecast-card/main/docs/editor.png" alt="The new editor" width="640">

- Pick the view first. Only settings that have an effect there are shown; all others stay saved.
- Short explanations where a setting needs one.
- Color pickers and a list for the color levels instead of text such as `0:red, 10:yellow`. CSS variables still work as text.
- New options: `layout`, `forecast_color`, `best_hours`, `range_low_attribute`, `range_high_attribute`.

### New: languages

- The editor and the card are available in Czech, Dutch, English, French, German, Italian, Polish, Portuguese, Brazilian Portuguese, Spanish and Swedish. Other languages show English texts.
- The texts are in `src/translations`. Corrections are welcome.

### What may look different after the update

- Bars get shorter if the actual production or the `forecast_attribute` is higher than every forecast and `max_value`, because the scale now includes them.
- With `scale_mode: daily`, the actual row uses the same scale as today's row.
- Sensors in Wh, kWh and MWh can be mixed. If you balanced this with `max_value` or `color_thresholds`, check those values. Cards whose forecast sensors all use one unit keep their scale.
- Numbers follow the number format of the Home Assistant user profile.
- Day labels wrap if they need more than 45 % of the card width.

### Fixed

- Actual production above every forecast is no longer cut off, nor is a `forecast_attribute` such as `estimate90` in the `fixed` and `auto` modes.
- Tooltips of the actual and remaining rows no longer say "Forecast".
- Colors such as `rgb(1, 2, 3)` no longer break the color levels in the editor.
- Animations respect the system setting for reduced motion.
- The card brings its own copy of Lit instead of taking it from inside Home Assistant, so updates of Home Assistant are less likely to break it.
- README: the Solcast attribute is called `estimate10`, not `pv_estimate10`.
