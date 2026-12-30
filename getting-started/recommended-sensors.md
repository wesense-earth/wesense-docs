# Recommended Sensors

## Sensor Selection Philosophy

When selecting sensors for WeSense, we prioritise in this order:

1. **Zero Maintenance** - Consumer sensors must work out of the box and stay accurate for years. If a sensor drifts, requires periodic calibration, or needs cleaning, it is not suitable for consumer deployment.

2. **Long-Term Stability** - Drift is the enemy. A sensor that is +-1C accurate but never drifts beats a +-0.1C sensor that drifts +-2C over a year.

3. **Accuracy** - Only matters after maintenance and stability are satisfied. The difference between +-0.2C and +-0.3C is irrelevant if both sensors are stable.

Select the **i** beside a sensor to see its drift, maintenance, temporary errors, permanent damage and evidence. "Not found" means we found no statement either way. [Calibration and Contamination](/getting-started/sensor-accuracy) explains how sensors lose accuracy and how to fix them.

Read [Why Durability Over Accuracy](/data/why-durability-over-accuracy) for the detailed evidence behind this approach.

### Maintenance Score Definitions

| Score | Meaning | In Practice |
|-------|---------|-------------|
| **Excellent (1)** | Factory calibrated for life | Plug in and forget forever. No user action ever needed. |
| **Very Good (2)** | Factory calibrated, minor caveat | Either needs one-time setup, OR has 4-star stability instead of 5-star. |
| **Good (2-2.5)** | Generally stable | May have minor drift over many years. Acceptable for most uses. |
| **Medium (3-3.5)** | Requires attention | Needs algorithmic compensation OR has known drift. Check periodically. |
| **High (4)** | Ongoing compensation | Provides relative measurements only. Not recommended for consumer deployment. |
| **Low (4.5-5)** | High maintenance | Drifts significantly. Requires periodic cleaning or calibration. Not recommended. |

### Stability Star Definitions

| Stars | Meaning | In Practice |
|-------|---------|-------------|
| 5-star | Medical/Industrial grade | Essentially zero drift. Will read the same in 5 years as day one. |
| 4-star | Excellent for deployment | Very low drift. Acceptable for long-term unattended operation. |
| 3-star | Good with caveats | Some drift expected over years. May need periodic verification. |
| 2-star | Noticeable drift | Requires algorithmic compensation or periodic recalibration. |
| 1-star | Significant drift | Not suitable for unattended deployment. |

---

Parts marked (untested) have not been run by WeSense; (supported, untested) means the firmware has a driver for the part. [Every sensor considered](#every-sensor-considered) lists all the parts compared.

## Best-in-Class Sensors (Priority 0)

| Sensor | Type | Calibration | Stability | Maint Score | Price (NZD) |
|--------|------|-------------|-----------|-------------|-------------|
| **TMP117** <SensorInfo s="TMP117"/> | Temp | None | 5-star | Excellent (1) | $20-26 |

Priority 0 sensors are special affordable best-in-class sensors with lifetime drift avoidance, no maintenance, zero calibration requirements and higher accuracy than Priority 1 sensors.

## Recommended Sensors (Priority 1)

These are the sensors we recommend for new builds. All have zero ongoing maintenance and minimal or no drift, except that CO2 sensors need [fresh air or an occasional calibration](/getting-started/co2-calibration). These are excellent sensors and are what we recommend you buy if you can afford them.

| Sensor | Type | Calibration | Stability | Maint Score | Price (NZD) |
|--------|------|-------------|-----------|-------------|-------------|
| **SHT45** <SensorInfo s="SHT45"/> | Temp + Humidity | None | 5-star | Excellent (1) | $11-22 |
| **SCD30** <SensorInfo s="SCD30"/> | CO2 | One-time FRC recommended | 5-star | Excellent (1.5) | $15-20 |
| **SPS30** <SensorInfo s="SPS30"/> (untested) | PM2.5/PM10 | None | 5-star | Excellent (1) | $43 |
| **INA226** <SensorInfo s="INA226"/> (untested) | Power | None | 5-star | Excellent (1) | $4-10 |
| **BMP390** <SensorInfo s="BMP390"/> | Pressure | One-time offset (optional) | 4-star | Very Good (2) | $5-12 |
| **TSL2591** <SensorInfo s="TSL2591"/> (untested) | Light | None | 4-star | Very Good (2) | $4-8 |
| **LTR-390UV** <SensorInfo s="LTR-390UV"/> (untested) | UV | None | 4-star | Very Good (2) | $12 |
| **INMP441** <SensorInfo s="INMP441"/> (untested) | Noise | None (needs DSP) | 3-star | High (4)* | $2-6 |

*Noise sensors have no zero-maintenance option due to DSP requirements. Component is stable.

**Note on 4-star stability:** BMP390, TSL2591, and LTR-390UV have 4-star stability because no 5-star option exists in their categories. They are still zero-maintenance but may exhibit very minor drift over many years.

### Air Quality Monitoring

Air quality can be measured several ways. We recommend CO2 and PM as primary indicators:

| Metric | What It Measures | Best Sensor | Stability | Recommended? |
|--------|------------------|-------------|-----------|--------------|
| **CO2** | Indoor ventilation quality | SCD30 <SensorInfo s="SCD30"/> | 5-star | YES - Primary indicator |
| **PM2.5/PM10** | Particulate pollution (dust, smoke, pollen) | SPS30 <SensorInfo s="SPS30"/> | 5-star | YES - Primary indicator |
| **VOC Index** | Volatile organic compounds | SGP41 <SensorInfo s="SGP41"/> | 2-star | NO - See "Supported But Not Recommended" |

---

## Alternative Sensors (Priority 2)

These sensors work well but have minor caveats compared to Priority 1 options. However they are still solid options — if you're on a budget, these are what you buy.

| Sensor | Type | Calibration | Stability | Caveat | Price (NZD) |
|--------|------|-------------|-----------|--------|-------------|
| **MS5611** <SensorInfo s="MS5611"/> | Pressure | None | 4-star | Drifts about six times more per year than the BMP390, by their datasheets. | $7 |
| **SCD40/41** <SensorInfo s="SCD4x"/> | CO2 | One-time FRC recommended | 4-star | PAS technology, slightly less stable than SCD30's dual-channel NDIR. | $20-53 |
| **SHT41** <SensorInfo s="SHT41"/> | Temp + Humidity | None | 5-star | Same stability as SHT45, just lower accuracy. Budget option. | $4-8 |
| **SHT40** <SensorInfo s="SHT40"/> | Temp + Humidity | None | 5-star | Same stability and typical accuracy as SHT41, with a wider worst-case humidity error. | US$3-8 |
| **BMP388** <SensorInfo s="BMP388"/> (supported, untested) | Pressure | One-time offset (optional) | 4-star | About twice the BMP390's rated drift. | Not found |
| **SEN55** <SensorInfo s="SEN55"/> (untested) | Multi (PM/VOC/NOx/T/H) | None | 4-star | All-in-one convenience. No CO2. VOC/NOx components have drift caveats. | $65-80 |
| **INA219** <SensorInfo s="INA219"/> (supported, untested) | Power | None | 5-star | Same stability as INA226, lower precision. Budget option. | $1-5 |

---

## Supported But Not Recommended

These sensors are supported by the firmware and we will log data from them if present, but we do not recommend purchasing them for new builds due to maintenance or drift concerns.

| Sensor | Type | Maint Score | Stability | Why Not Recommended |
|--------|------|-------------|-----------|---------------------|
| **SGP41** <SensorInfo s="SGP41"/> (supported, untested) | VOC/NOx | High (4) | 2-star | Provides relative index only, not absolute measurements. Relies on algorithmic compensation. Useful for detecting sudden changes but not reliable for long-term absolute readings. |
| **SGP40** <SensorInfo s="SGP40"/> (untested) | VOC | High (4) | 2-star | Same as SGP41 but without NOx. |
| **BME680** <SensorInfo s="BME680"/> | VOC + T/H/P | Medium (3.5) | 2-star | VOC requires 48h burn-in and BSEC library. T/H/P sensors are low priority compared to dedicated sensors. |
| **PMS5003** <SensorInfo s="PMS5003"/> | PM | Low (4.5) | 2-star | Drifts due to optical fouling. Requires periodic cleaning. Lifespan limited by internal fan. Use SPS30 instead. |
| **SDS011** <SensorInfo s="SDS011"/> (untested) | PM | Low (4.5) | 2-star | Same drift and cleaning issues as PMS5003. |
| **AHT20** <SensorInfo s="AHT20"/> (supported, untested) | T/H | Low (4.5) | 2-star | Moderate drift. Poor long-term confidence. Use SHT4x instead. |
| **BMP280** <SensorInfo s="BMP280"/> (supported, untested) | Pressure | Good (2) | 3-star | High solder drift risk. Needs one-time offset calibration. Use BMP390 or MS5611 instead. |
| **CM1106-C** <SensorInfo s="CM1106-C"/> | CO2 | Low (5) | 1-star | Single-channel NDIR with ABC. Not recommended for 24/7 indoor spaces where fresh air exposure cannot be guaranteed. |

---

## Detailed Sensor Information

<!-- IMAGE: /images/sensors/sensor-lineup.jpg — Photo of recommended sensor breakout boards (SHT45, SCD30, SPS30, MS5611, etc.) -->

### Temperature and Humidity

#### SHT45 (Sensirion) — Recommended <SensorInfo s="SHT45"/>

<!-- IMAGE: /images/sensors/sht45-breakout.jpg — Photo of SHT45 breakout board -->
The best integrated temperature and humidity sensor. Zero maintenance, factory calibrated for life.

| Specification | Value |
|--------------|-------|
| Temperature Accuracy | +-0.1C typical |
| Humidity Accuracy | +-1.0% RH typical |
| Stability | 5-star (zero drift) |
| I2C Address | 0x44 (fixed) |
| Power | 3.3V, <1mA |
| Calibration | Factory calibrated, immediate use |

#### SHT41 (Sensirion) — Budget Alternative <SensorInfo s="SHT41"/>
Same excellent stability as SHT45, slightly lower accuracy. Good budget option.

| Specification | Value |
|--------------|-------|
| Temperature Accuracy | +-0.2C typical |
| Humidity Accuracy | +-1.8% RH typical, +-2.5% maximum (mid-range) |
| Stability | 5-star (zero drift) |
| I2C Address | 0x44 (fixed) |
| Power | 3.3V, <1mA |
| Calibration | Factory calibrated, immediate use |

#### SHT40 (Sensirion) — Budget Alternative <SensorInfo s="SHT40"/>
Same stability and typical accuracy as SHT41. Individual parts may be further out on humidity.

| Specification | Value |
|--------------|-------|
| Temperature Accuracy | +-0.2C typical |
| Humidity Accuracy | +-1.8% RH typical, +-3.5% maximum (mid-range) |
| Stability | 5-star (zero drift) |
| I2C Address | 0x44 (most parts) |
| Power | 3.3V, <1mA |
| Calibration | Factory calibrated, immediate use |

#### TMP117 (Texas Instruments) — Precision Temperature <SensorInfo s="TMP117"/>
Only needed if you specifically require a guaranteed (maximum) +-0.1C. For most applications, SHT45 is sufficient.

| Specification | Value |
|--------------|-------|
| Temperature Accuracy | +-0.1C (from -20C to +50C) |
| Temperature Range | -55C to +150C |
| Resolution | 0.0078C (16-bit) |
| Stability | 5-star (NIST traceable) |
| I2C Address | 0x48 (default), configurable |
| Power | 3.3V, 3.5uA typical |
| Calibration | Factory calibrated, immediate use |

> **Note:** Temperature-only sensor. Pair with SHT45 for humidity measurement.

#### AHT20 (Aosong) — Not Recommended <SensorInfo s="AHT20"/>

| Specification | Value |
|--------------|-------|
| Temperature Accuracy | +-0.3C |
| Humidity Accuracy | +-2% RH |
| Stability | 2-star (moderate drift) |
| I2C Address | 0x38 |

> **Warning:** Not recommended for new builds. Known for poor long-term stability and drift. Use SHT4x instead.

---

### CO2 Sensors

#### SCD30 (Sensirion) — Recommended <SensorInfo s="SCD30"/>
Dual-channel NDIR CO2 sensor with superior long-term stability. The dual-channel design provides hardware-level drift compensation.

| Specification | Value |
|--------------|-------|
| Range | 400-40000 ppm |
| Accuracy | +-(30 ppm + 3% of reading) |
| Stability | 5-star (dual-channel compensation) |
| I2C Address | 0x61 |
| Power | 3.3-5.5V, ~19mA average |
| Technology | Dual-Channel NDIR |
| Calibration | 7 days ASC; one-time FRC recommended at install |

**Why SCD30 over SCD4x:** The dual-channel NDIR technology provides hardware-level drift compensation, making it more stable long-term than the SCD4x's photoacoustic sensing.

#### SCD4x (Sensirion) — Alternative <SensorInfo s="SCD4x"/>
Photoacoustic CO2 sensor. Smaller form factor than SCD30, slightly less stable long-term.

| Specification | Value |
|--------------|-------|
| Range | 400-5000 ppm (SCD41) or 400-2000 ppm (SCD40) |
| Accuracy | +-(40 ppm + 5% of reading) |
| Stability | 4-star |
| I2C Address | 0x62 |
| Power | 3.3V, ~15mA average |
| Technology | Photoacoustic Sensing (PAS) |
| Calibration | 7 days ASC; one-time FRC recommended at install |

#### CM1106-C (Winsen) — Not Recommended <SensorInfo s="CM1106-C"/>

| Specification | Value |
|--------------|-------|
| Range | 400-5000 ppm |
| Accuracy | +-(50 ppm + 5% of reading) |
| Stability | 1-star (ABC reliant) |
| I2C Address | 0x31 |
| Power | **5V required** (4.5-5.5V) |
| Technology | Single-Channel NDIR |
| Calibration | 15 days ABC cycle |

> **Warning:** Not recommended. ABC requires regular exposure to fresh air (~400ppm CO2) to maintain accuracy. Not suitable for 24/7 indoor spaces.

---

### Pressure Sensors

#### BMP390L (Bosch) — Recommended <SensorInfo s="BMP390"/>
The lowest rated drift here: +-0.16 hPa over 12 months. Soldering shifts its reading by up to 0.8 hPa, once; an offset correction removes that. The WeSense firmware has no pressure offset setting, so a node reads with the shift in place.

| Specification | Value |
|--------------|-------|
| Pressure Accuracy | +-0.03 hPa relative |
| Pressure Range | 300-1250 hPa |
| Stability | 4-star |
| I2C Address | 0x76 or 0x77 |
| Power | 3.3V, ~3.2uA |
| Calibration | One-time offset, optional |

#### MS5611 (TE Connectivity) — Alternative <SensorInfo s="MS5611"/>
High-resolution barometric pressure sensor with no calibration required. Its rated drift, +-1 hPa per year, is higher than the BMP390's.

| Specification | Value |
|--------------|-------|
| Pressure Range | 10-1200 mbar |
| Resolution | 0.012 mbar |
| Stability | 4-star |
| I2C Address | 0x76 or 0x77 |
| Power | 3.3V |
| Calibration | Factory calibrated, no user action needed |

#### BMP280 (Bosch) — Not Recommended <SensorInfo s="BMP280"/>

| Specification | Value |
|--------------|-------|
| Pressure Accuracy | +-1.0 hPa |
| Stability | 3-star (solder drift risk) |
| I2C Address | 0x76 or 0x77 |

> **Warning:** High risk of solder-induced drift. Use BMP390 or MS5611 instead.

---

### Particulate Matter Sensors

#### SPS30 (Sensirion) — Recommended <SensorInfo s="SPS30"/>
Laser-scattering particulate matter sensor with built-in contamination resistance and 10+ year lifetime.

| Specification | Value |
|--------------|-------|
| Measurements | PM1.0, PM2.5, PM4, PM10 (ug/m3) |
| Accuracy | +-10% |
| Stability | 5-star (contamination resistant) |
| Interface | I2C or UART |
| I2C Address | 0x69 |
| Power | 5V, ~55mA average |
| Lifetime | 10+ years |
| Calibration | Factory calibrated, no maintenance |

#### PMS5003 (Plantower) — Not Recommended <SensorInfo s="PMS5003"/>

| Specification | Value |
|--------------|-------|
| Measurements | PM1.0, PM2.5, PM10 (ug/m3) |
| Stability | 2-star (drifts) |
| Interface | UART (9600 baud) |
| Power | 5V, ~100mA active |

> **Warning:** Drifts due to optical fouling, requires periodic cleaning, and has limited lifespan due to internal fan. Use SPS30 instead.

---

### Air Quality Sensors

#### SGP41 (Sensirion) — Not Recommended <SensorInfo s="SGP41"/>

| Specification | Value |
|--------------|-------|
| VOC Index | 0-500 (relative scale) |
| NOx Index | 0-500 (relative scale) |
| Stability | 2-star (algorithm-managed) |
| I2C Address | 0x59 |
| Calibration | 12 hours conditioning |

> **Warning:** Provides relative index values only, not absolute concentrations. For reliable air quality monitoring, use CO2 (SCD30) and PM (SPS30) sensors instead.

#### BME680 (Bosch) — Not Recommended <SensorInfo s="BME680"/>

| Specification | Value |
|--------------|-------|
| Gas Resistance | kOhm (for VOC indication) |
| Also measures | Temp (+-0.5C), Humidity (+-3% RH), Pressure (+-0.6 hPa) |
| Stability | 2-star |
| I2C Address | 0x76 or 0x77 |
| Calibration | 48 hours BSEC burn-in |

> **Warning:** VOC measurement requires 48h burn-in and complex BSEC library. T/H/P sensors are lower priority than dedicated sensors. Supported for existing installations.

---

### Light Sensors

#### TSL2591 (ams-OSRAM) — Recommended <SensorInfo s="TSL2591"/>

| Specification | Value |
|--------------|-------|
| Range | 188 uLux to 88,000 Lux |
| Channels | Visible + IR (separate) |
| Stability | 4-star |
| I2C Address | 0x29 |
| Calibration | Factory calibrated, no maintenance |

---

### UV Sensors

#### LTR-390UV (Lite-On) — Recommended <SensorInfo s="LTR-390UV"/>

| Specification | Value |
|--------------|-------|
| UV Resolution | 13-bit |
| ALS Resolution | 20-bit |
| Stability | 4-star |
| I2C Address | 0x53 |
| Calibration | Factory calibrated, no maintenance |

---

### Power Monitoring

#### INA226 (Texas Instruments) — Recommended <SensorInfo s="INA226"/>

| Specification | Value |
|--------------|-------|
| Bus Voltage | 0-36V |
| Resolution | 16-bit ADC |
| Stability | 5-star |
| I2C Address | 0x40-0x4F (configurable) |
| Calibration | Factory calibrated, no maintenance |

#### INA219 (Texas Instruments) — Budget Alternative <SensorInfo s="INA219"/>

| Specification | Value |
|--------------|-------|
| Bus Voltage | 0-26V |
| Current Range | 0-3.2A (with 0.1 Ohm shunt) |
| Resolution | 12-bit |
| Stability | 5-star |
| I2C Address | 0x40-0x4F (configurable) |
| Calibration | Factory calibrated, no maintenance |

---

### Noise Sensors

#### INMP441 (InvenSense) — Recommended <SensorInfo s="INMP441"/>

| Specification | Value |
|--------------|-------|
| SNR | 61dB |
| Sensitivity | -26dBFS |
| Interface | I2S |
| Power | 3.3V |

> **Note:** All noise sensors require DSP processing to calculate dB SPL. There is no zero-maintenance option in this category.

---

## Multi-Sensor Modules

Sensirion offers all-in-one modules that combine multiple sensors into a single package. These simplify builds at the cost of flexibility.

| Module | Sensors | CO2? | T/H Grade | Price (NZD) |
|--------|---------|------|-----------|-------------|
| **SEN54** <SensorInfo s="SEN54"/> | PM + VOC + NOx + T/H | No | Standard (+-0.45C, +-4.5%RH) | $45-55 |
| **SEN55** <SensorInfo s="SEN55"/> | PM + VOC + NOx + T/H | No | Premium (+-0.2C, +-1.5%RH) | $50-65 |
| **SEN66** <SensorInfo s="SEN66"/> | PM + VOC + NOx + CO2 + T/H | Yes (SCD4x-based) | Standard | $70-85 |
| **SEN68** <SensorInfo s="SEN68"/> | PM + VOC + NOx + formaldehyde + T/H | No | Premium | $80-100 |

All SEN modules are factory calibrated with no ongoing maintenance. The CO2-equipped SEN66 benefits from one-time FRC on installation.

---

## Power Draw

For battery and solar builds. Figures are typical values from the manufacturers' datasheets at 25°C, for the **bare sensor only**. Breakout boards add regulators and LEDs that often draw more than the sensor itself, so measure the finished node.

| Sensor | Supply | While measuring | Asleep / idle | Notes |
|--------|--------|-----------------|---------------|-------|
| **TMP117** <SensorInfo s="TMP117"/> | 1.8-5.5V | 135 uA (3.5 uA average at 1 reading/s) | 0.15 uA | |
| **SHT45 / SHT41 / SHT40** <SensorInfo s="SHT45"/> | 1.08-3.6V | 320 uA (2.2 uA average at 1 reading/s) | 0.08 uA | Heater off. The heater draws up to 100 mA |
| **AHT20** <SensorInfo s="AHT20"/> | 2.0-5.5V | 23 uA | 0.25 uA max | |
| **SCD30** <SensorInfo s="SCD30"/> | 3.3-5.5V | 19 mA average (1 reading/2s), 75 mA peak | Not specified | |
| **SCD40 / SCD41** <SensorInfo s="SCD4x"/> | 2.4-5.5V | 15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only) | Not specified | At 3.3V. 175 mA peak |
| **CM1106-C** <SensorInfo s="CM1106-C"/> | 4.5-5.5V | Under 45 mA | Not specified | |
| **MS5611** <SensorInfo s="MS5611"/> | 1.8-3.6V | 0.9-12.5 uA at 1 reading/s (by oversampling) | 0.02 uA | 1.4 mA peak |
| **BMP390** <SensorInfo s="BMP390"/> | 1.65-3.6V | 3.2-46 uA at 1 reading/s (by oversampling) | 1.4 uA | |
| **BMP280** <SensorInfo s="BMP280"/> | 1.71-3.6V | 2.8 uA at 1 reading/s | 0.1 uA | |
| **BME680** <SensorInfo s="BME680"/> | 1.71-3.6V | 3.7 uA at 1 reading/s without gas. With gas: 0.09 mA (every 300s), 0.9 mA (every 3s), 12 mA (every 1s) | 0.15 uA | |
| **SPS30** <SensorInfo s="SPS30"/> | 4.5-5.5V | 55 mA, 80 mA while the fan starts | 38 uA sleep, 330 uA idle | Needs 8-30s to start; longer in clean air |
| **PMS5003** <SensorInfo s="PMS5003"/> | 4.5-5.5V | Up to 100 mA | Up to 200 uA | |
| **SDS011** <SensorInfo s="SDS011"/> | 5V | 70 mA | Under 4 mA | |
| **SEN54** <SensorInfo s="SEN54"/> | 4.5-5.5V | 63 mA (6.5 mA gas and T/H only) | 0.7 mA | |
| **SEN55** <SensorInfo s="SEN55"/> | 4.5-5.5V | 63 mA (6.8 mA gas and T/H only) | 2.6 mA | |
| **SEN66** <SensorInfo s="SEN66"/> | 3.3V | 90 mA | 3.3 mA | |
| **SEN68** <SensorInfo s="SEN68"/> | 3.3V | 75 mA | 3.3 mA | |
| **SGP40** <SensorInfo s="SGP40"/> | 1.7-3.6V | 2.6 mA | 34 uA | |
| **SGP41** <SensorInfo s="SGP41"/> | 1.7-3.6V | 3.0 mA | 34 uA | |
| **TSL2591** <SensorInfo s="TSL2591"/> | 2.7-3.6V | 275 uA | 2.3 uA | |
| **LTR-390UV** <SensorInfo s="LTR-390UV"/> | 1.7-3.6V | 110 uA | 1 uA | At 2.8V |
| **INA226** <SensorInfo s="INA226"/> | 2.7-5.5V | 330 uA | 0.5 uA | |
| **INA219** <SensorInfo s="INA219"/> | 3.0-5.5V | 0.7 mA | 6 uA | |
| **INMP441** <SensorInfo s="INMP441"/> | 1.62-3.63V | 2.2 mA | 4.5 uA | At 3.3V |

Particulate sensors use far more than anything else because of the fan. On a battery, run one briefly every 10-15 minutes and sleep it in between.

---

## Full Sensor Comparison Spreadsheet

For the complete dataset with all 50+ sensors, download the [full sensor comparison spreadsheet](/datasheets/WeSense%20-%20Sensor%20Comparison.csv). Columns include maintenance scores, stability ratings, accuracy details, prices, technologies, interfaces, calibration specs, and Arduino libraries.

## Every Sensor Considered

Every part compared for this page, lowest published drift first in each table. Drift is the maker's figure, not one we have measured, and accelerated tests (hours at high temperature) cannot be compared with per-year figures. "Not found" means no figure was found, not that the part does not drift.

**Tested** parts have been run by WeSense. **Supported, untested** parts have a driver in the firmware but have not been run. **Untested** parts have neither. US$ is the price of a single chip at JLCPCB (December 2026); modules and breakout boards cost more. Part names link to the listing, where the datasheet can usually be downloaded.

### All Temperature and Humidity

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [SHT45](https://jlcpcb.com/partdetail/C5360602) <SensorInfo s="SHT45"/> | I2C | RH <0.2 %/yr, T <0.03 °C/yr | 4.93 | Tested | Filtered version (AD1F) recommended |
| [SHT41](https://jlcpcb.com/partdetail/C7461861) <SensorInfo s="SHT41"/> | I2C | RH <0.2 %/yr, T <0.03 °C/yr | 3.26 | Tested |  |
| [SHT43](https://jlcpcb.com/partdetail/C7461864) | I2C | RH <0.2 %/yr, T <0.01 °C/yr | 8.42 | Supported, untested | Calibration traceable to ISO 17025 |
| [HDC3022DEJR](https://jlcpcb.com/partdetail/C17434731) | I2C | RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr | 5.87 | Untested | Filter cover. Can correct RH offset with its heater |
| [HDC3020DEFR](https://jlcpcb.com/partdetail/C7472806) | I2C | RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr | 1.93 | Untested | Can correct RH offset with its heater |
| [SHT40](https://jlcpcb.com/partdetail/C2848306) <SensorInfo s="SHT40"/> | I2C | RH <0.25 %/yr, T <0.03 °C/yr | 1.85 | Tested |  |
| [SHT31-DIS-B2.5kS](https://jlcpcb.com/partdetail/C80862) | I2C | RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max | 4.59 | Untested |  |
| [SHT35-DIS-F2.5KS](https://jlcpcb.com/partdetail/C2832040) | I2C | RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max | 9.93 | Untested |  |
| [SHT85](https://jlcpcb.com/partdetail/C779800) | I2C | RH <0.25 %/yr, T <0.03 °C/yr max | 34.55 | Untested | Pluggable and filtered |
| [SHTC3-TR-10KS](https://jlcpcb.com/partdetail/C2880044) | I2C | RH <0.25 %/yr, T <0.02 °C/yr | 2.37 | Untested |  |
| [SHT20-TR-1.5KS](https://jlcpcb.com/partdetail/C53865) | I2C | RH <0.25 %/yr, T <0.02 °C/yr | 5.77 | Untested |  |
| [SHT21-TR-1.5KS](https://jlcpcb.com/partdetail/C45324640) | I2C | RH <0.25 %/yr, T <0.02 °C/yr | 9.02 | Untested |  |
| [HDC2010YPAR](https://jlcpcb.com/partdetail/C477922) | I2C | RH ±0.25 %/yr | 0.86 | Untested |  |
| [HDC1080DMBR](https://jlcpcb.com/partdetail/C82227) | I2C | RH ±0.25 %/yr | 3.17 | Untested |  |
| [ENS210-LQFM](https://jlcpcb.com/partdetail/C2991202) | I2C | RH 0.25 %/yr, T 0.005 °C/yr | 1.65 | Untested | The temperature figure is unusually low |
| [SI7021-A20-GM1R](https://jlcpcb.com/partdetail/C132603) | I2C | RH <0.25 %/yr | 8.68 | Untested |  |
| [GXHT30C](https://jlcpcb.com/partdetail/C2913569) | I2C | RH <0.25 %/yr, T <0.03 °C/yr | 0.95 | Untested |  |
| [FHT40-DD-TR](https://jlcpcb.com/partdetail/C51901045) | I2C | RH <0.3 %/yr | 0.96 | Untested |  |
| [GXHTC3C](https://jlcpcb.com/partdetail/C2913568) | I2C | RH <0.5 %/yr, T <0.02 °C/yr | 0.74 | Untested |  |
| [HTU21D](https://jlcpcb.com/partdetail/C83479) | I2C | RH 0.5 %/yr, T 0.04 °C/yr | 1.39 | Untested |  |
| [HTS221TR](https://jlcpcb.com/partdetail/C91142) | I2C | RH 0.5 %/yr, T 0.05 °C/yr | 5.32 | Untested |  |
| [BME280](https://jlcpcb.com/partdetail/C92489) | I2C/SPI | RH 0.5 %/yr, pressure ±1.0 hPa/yr | 11.70 | Untested | Also measures pressure |
| [AHT21B](https://jlcpcb.com/partdetail/C3012624) | I2C | RH <1 %/yr, T <0.04 °C/yr | 1.60 | Untested |  |
| [AHT20](https://jlcpcb.com/partdetail/C2757850) <SensorInfo s="AHT20"/> | I2C | RH <1 %/yr, T <0.1 °C/yr | 0.79 | Supported, untested |  |
| [AHT25](https://jlcpcb.com/partdetail/C3012623) | I2C | RH <1 %/yr, T <0.1 °C/yr | 1.79 | Untested |  |
| [CHT20MEMS](https://jlcpcb.com/partdetail/C26159166) | I2C | RH <1 %/yr, T <0.1 °C/yr | 0.65 | Untested |  |
| [GXHT40AD](https://jlcpcb.com/partdetail/C48887140) | I2C | Not found | 0.83 | Untested |  |
| [HPP845E031R4](https://jlcpcb.com/partdetail/C3664360) | I2C | Not found | 3.25 | Untested |  |
| [AHT30](https://jlcpcb.com/partdetail/C45354925) | I2C | Not found | 0.71 | Untested |  |
| [CHT40MEMS](https://jlcpcb.com/partdetail/C54305346) | I2C | Not found | 0.54 | Untested |  |

### All Temperature Only

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [MAX31889ALT+](https://jlcpcb.com/partdetail/C7460595) | I2C | 0.015 °C after 1000 h at 70 °C | 7.57 | Untested | Accelerated test, not comparable with the TI figures |
| [TMP116AIDRVR](https://jlcpcb.com/partdetail/C2691433) | I2C | ±0.02 °C after 300 h at 150 °C | 2.41 | Untested | Shorter test than TMP117 and TMP119 |
| [TMP117](https://jlcpcb.com/partdetail/C699536) <SensorInfo s="TMP117"/> | I2C | ±0.03 °C after 1000 h at 150 °C | 1.47 | Tested |  |
| [TMP119AIYBGR](https://jlcpcb.com/partdetail/C22428347) | I2C | ±0.03 °C after 1000 h at 150 °C | 3.88 | Untested |  |
| [STS40-CD1B-R3](https://jlcpcb.com/partdetail/C3663556) | I2C | <0.03 °C/yr | 0.70 | Untested |  |
| [STS35-DIS-B2.5KS](https://jlcpcb.com/partdetail/C7461886) | I2C | Max <0.03 °C/yr | 2.48 | Untested |  |
| [TMP1075DR](https://jlcpcb.com/partdetail/C2878381) | I2C | 0.0625 °C after 500 h at 150 °C | 7.75 | Untested |  |
| [AS6221-AWLT-S](https://jlcpcb.com/partdetail/C3663150) | I2C | Not found | 1.51 | Untested |  |
| [ADT7420UCPZ-RL7](https://jlcpcb.com/partdetail/C89843) | I2C | Not found | 10.30 | Untested |  |
| [ADT7422CCPZ-RL7](https://jlcpcb.com/partdetail/C1021554) | I2C | Not found | 7.89 | Untested |  |
| [MCP9808-E/MS](https://jlcpcb.com/partdetail/C94847) | I2C | Not found | 2.20 | Untested |  |
| [TMP112D2IDPWR](https://jlcpcb.com/partdetail/C41613864) | I2C | Not found | 0.52 | Untested |  |
| [P3T1755DP/Q900Z](https://jlcpcb.com/partdetail/C20234291) | I2C | Not found | 1.54 | Untested |  |
| [MAX30205MTA+T](https://jlcpcb.com/partdetail/C476171) | I2C | Not found | 9.52 | Untested | Designed for body temperature |
| [STTS22HTR](https://jlcpcb.com/partdetail/C2969838) | I2C | Not found | 2.20 | Untested |  |

### All CO2

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [SCD30](https://jlcpcb.com/partdetail/C1519271) <SensorInfo s="SCD30"/> | I2C/UART(Modbus)/PWM | ±50 ppm over lifetime with calibration | 52.92 | Tested | Dual-channel NDIR |
| [SCD41](https://jlcpcb.com/partdetail/C3659362) <SensorInfo s="SCD4x"/> | I2C | ±(5 ppm + 0.5 %)/yr with ASC | 21.20 | Tested | Automatic correction needs fresh air weekly |
| [SCD40](https://jlcpcb.com/partdetail/C3659421) <SensorInfo s="SCD4x"/> | I2C | ±(5 ppm + 0.5 %) extra after five years with ASC | 15.90 | Tested |  |
| [SCD43](https://jlcpcb.com/partdetail/C50182965) | I2C | ±(5 ppm + 0.5 %)/yr | 17.84 | Supported, untested |  |
| [PASCO2V01AUMA2](https://jlcpcb.com/partdetail/C3659366) | I2C/UART/PWM | 1 %/yr of reading with ABOC on | 56.19 | Untested | Also needs a 12 V supply |
| Sunrise 006-0-0008 | I2C/UART | Not found | Not found | Untested | Sold by CO2Meter at about US$59. Maker claims a life over 15 years (web figure) |
| CM1107N | I2C/UART/PWM | Not found | Not found | Untested | Dual-beam NDIR, self-correction off by default. [Datasheet](https://endrich.com/Datenblätter/Sensoren/Gassensoren/CM1107N.pdf) claims a life of 10 years or more |
| [STCC4-D-R3](https://jlcpcb.com/partdetail/C49191471) | I2C | Not found | 11.31 | Untested | Accuracy only ±(100 ppm + 10%) |
| [SEN63C-SIN-T](https://jlcpcb.com/partdetail/C52088895) | I2C | PM 2 µg/m³/yr | 26.35 | Untested | PM, CO2, humidity, temperature. Preliminary datasheet |
| [T6793](https://jlcpcb.com/partdetail/C6278728) | I2C/UART/PWM | Not found | 46.81 | Untested |  |
| CM1106 | I2C/UART/PWM | Not found | Not found | Tested | Single beam, automatic correction. No datasheet link |
| [MH-Z19B](https://jlcpcb.com/partdetail/C242514) | UART/PWM (no I2C) | Not found | 29.55 | Untested | Automatic correction |
| S88 | UART (S88 I2C not confirmed) | Not found | Not found | Untested | About US$123 at DigiKey. Successor to the S8 |
| [ACD1200](https://jlcpcb.com/partdetail/C45354800) | I2C/UART | Not found | 9.65 | Untested |  |

### All Particulate Matter

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [SPS30](https://jlcpcb.com/partdetail/C5900567) <SensorInfo s="SPS30"/> | I2C/UART | Max ±1.25 µg/m³/yr (±1.25 % above 100) | 30.86 | Untested | 5 V. Fan cleans itself weekly |
| [SEN65-SIN-T](https://jlcpcb.com/partdetail/C52202591) | I2C | Max 1.25 µg/m³/yr (1.25 % above 100) | 24.18 | Untested | PM, VOC, NOx, humidity, temperature |
| [SEN50-SDN-T](https://jlcpcb.com/partdetail/C7000490) | I2C | Max 1.25 µg/m³/yr (1.25 % above 100) | 16.49 | Untested |  |
| [SEN55](https://jlcpcb.com/partdetail/C7000491) <SensorInfo s="SEN55"/> | I2C | Max 1.25 µg/m³/yr (1.25 % above 100) | 25.65 | Untested | PM, VOC, NOx, humidity, temperature |
| [BMV080](https://jlcpcb.com/partdetail/C17389571) | I2C/SPI | Not found | 15.19 | Untested | No fan, very small |
| SN-GCJA5 | I2C/UART | Not found | Not found | Untested | Listed as obsolete |
| PMSA003I | I2C | Not found | Not found | Untested | About US$40 as a breakout board. Optics can foul |
| [PMS7003M](https://jlcpcb.com/partdetail/C89094) | UART (no I2C) | Not found | 15.12 | Untested |  |
| [PMS5003](https://jlcpcb.com/partdetail/C91431) <SensorInfo s="PMS5003"/> | UART (no I2C) | Drifted in a 320-day field study | 16.23 | Tested | Not recommended |
| SDS011 <SensorInfo s="SDS011"/> | UART (no I2C) | Not found | Not found | Untested | Not recommended. Laser life up to 8000 hours |
| [HPMA115S0-HLO](https://jlcpcb.com/partdetail/C2992355) | UART (no I2C) | Not found | 16.40 | Untested |  |

### All Pressure Sensors

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [BMP581](https://jlcpcb.com/partdetail/C5362283) <SensorInfo s="BMP581"/> | I2C/SPI | ±0.1 hPa/yr; solder ±0.3 | 2.21 | Untested | Not protected against liquid. The WeSense firmware does not read it yet |
| [BMP580](https://jlcpcb.com/partdetail/C22391138) <SensorInfo s="BMP580"/> | I2C/SPI | ±0.1 hPa/yr | 1.21 | Untested | No public datasheet; figure from Bosch's website. The WeSense firmware does not read it yet |
| [ICP-20100](https://jlcpcb.com/partdetail/C5343527) | I2C/I3C/SPI | ±0.1 hPa/yr | 1.75 | Untested | One distributor lists it as obsolete |
| [SPA06-003](https://jlcpcb.com/partdetail/C30589048) | I2C/SPI | ±0.1 hPa/12 months; solder ±0.3 | 0.74 | Untested | Maker's claim, no independent check |
| [SPL07-003](https://jlcpcb.com/partdetail/C3253727) | I2C/SPI | ±0.1 hPa/12 months | 0.88 | Untested | Maker's claim, no independent check |
| [BMP585](https://jlcpcb.com/partdetail/C18184976) <SensorInfo s="BMP585"/> | I2C/SPI | ±0.15 hPa/yr (Bosch website: ±0.2) | 3.58 | Untested | Gel-filled, liquid resistant. The WeSense firmware does not read it yet |
| [BMP390L](https://jlcpcb.com/partdetail/C2684802) <SensorInfo s="BMP390"/> | I2C/SPI | ±0.16 hPa/12 months; solder up to 0.8 | 3.48 | Tested |  |
| [LPS22HH](https://jlcpcb.com/partdetail/C2827824) <SensorInfo s="LPS22HH"/> | I2C/SPI | ±0.33 hPa/yr; solder ±0.5 | 5.20 | Untested |  |
| BMP388 <SensorInfo s="BMP388"/> | I2C/SPI | ±0.33 hPa/12 months | Not found | Supported, untested | Buy genuine Bosch; clones are sold under this name |
| [SPL16-001](https://jlcpcb.com/partdetail/C2684430) | I2C/SPI | 0.5 hPa/12 months | 3.63 | Untested |  |
| [BMP384](https://jlcpcb.com/partdetail/C5577555) | I2C/SPI | ±0.7 hPa/12 months | 2.53 | Untested | Gel-filled |
| [MS561101BA03-50](https://jlcpcb.com/partdetail/C15639) <SensorInfo s="MS5611"/> | I2C/SPI | ±1 hPa/yr | 6.14 | Tested |  |
| [MS560702BA03-50](https://jlcpcb.com/partdetail/C97627) | I2C/SPI | ±1 hPa/yr | 4.19 | Untested |  |
| [MS563702BA03-50](https://jlcpcb.com/partdetail/C3033010) | I2C | ±1 hPa/yr | 6.84 | Untested |  |
| [LPS28DFWTR](https://jlcpcb.com/partdetail/C3263277) | I2C/SPI (I3C) | ±1 hPa/yr | 4.75 | Untested | Water resistant |
| [LPS27HHWTR](https://jlcpcb.com/partdetail/C3010792) | I2C/SPI | 1 hPa/yr; solder ±0.5 | 5.27 | Untested | Water resistant |
| [LPS33WTR](https://jlcpcb.com/partdetail/C3210737) | I2C/SPI | ±1 hPa | 2.39 | Untested | Water resistant |
| [ICP-10111](https://jlcpcb.com/partdetail/C5772344) | I2C | ±1 hPa/yr | 1.38 | Untested |  |
| DPS368 | I2C/SPI | ±1 hPa | Not found | Untested |  |
| [HP203B](https://jlcpcb.com/partdetail/C138665) | I2C | ±1.5 hPa after 1 year | 1.26 | Untested |  |
| [MS583730BA01-50](https://jlcpcb.com/partdetail/C2887941) | I2C | Not found | 9.38 | Untested | Depth sensor |
| [LPS25HBTR](https://jlcpcb.com/partdetail/C87898) | I2C/SPI | Not found | 4.63 | Untested |  |
| [HSFPAR004A](https://jlcpcb.com/partdetail/C470800) | I2C | Not found | 2.68 | Untested |  |
| [ILPS28QSWTR](https://jlcpcb.com/partdetail/C5267414) | I2C/SPI | Not found | 7.09 | Untested |  |
| [MPL3115A2R1](https://jlcpcb.com/partdetail/C54429) | I2C | Not found | 6.27 | Untested |  |
| [HSPPAD132A](https://jlcpcb.com/partdetail/C351181) | I2C/SPI | Not found | 12.04 | Untested |  |
| [ICP-10125](https://jlcpcb.com/partdetail/C2938820) | I2C | Not found | 6.38 | Untested | Waterproof |
| BMP280 <SensorInfo s="BMP280"/> | I2C/SPI | ±1.0 hPa/yr | Not found | Supported, untested | Not recommended |

### All Light

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [TSL2591](https://jlcpcb.com/partdetail/C176812) <SensorInfo s="TSL2591"/> | I2C | Not found | 2.93 | Untested |  |
| [VEML7700-TR](https://jlcpcb.com/partdetail/C504893) | I2C | Not found | 1.08 | Untested | Reported erratic above 70,000 lux |
| [VEML6030](https://jlcpcb.com/partdetail/C132182) | I2C | Not found | 0.78 | Untested |  |
| [VEML6035](https://jlcpcb.com/partdetail/C2655158) | I2C | Not found | 1.49 | Untested |  |
| [OPT3004DTSR](https://jlcpcb.com/partdetail/C5220076) | I2C | Not found | 0.80 | Untested | Close match to the human eye |
| [OPT4001DTSR](https://jlcpcb.com/partdetail/C17612395) | I2C | Not found | 1.99 | Untested |  |
| [OPT3001DNPRQ1](https://jlcpcb.com/partdetail/C2876782) | I2C | Not found | 27.00 | Untested |  |
| [LTR-329ALS-01](https://jlcpcb.com/partdetail/C284894) | I2C | Not found | 0.55 | Untested |  |
| [LTR-303ALS-01](https://jlcpcb.com/partdetail/C364577) | I2C | Not found | 0.53 | Untested |  |
| [BH1750FVI-TR](https://jlcpcb.com/partdetail/C78960) | I2C | Not found | 0.92 | Untested |  |
| [BH1730FVC-TR](https://jlcpcb.com/partdetail/C79616) | I2C | Not found | 0.59 | Untested |  |
| [APDS-9306-065](https://jlcpcb.com/partdetail/C2649498) | I2C | Not found | 0.88 | Untested |  |
| [AS7341-DLGM](https://jlcpcb.com/partdetail/C2649486) | I2C | Not found | 7.51 | Untested | 11 spectral channels |
| [TSL25721FN](https://jlcpcb.com/partdetail/C22413983) | I2C | Not found | 2.23 | Untested |  |

### All UV

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [LTR-390UV](https://jlcpcb.com/partdetail/C492374) <SensorInfo s="LTR-390UV"/> | I2C | Not found | 3.38 | Untested |  |
| [AS7331-AQFT](https://jlcpcb.com/partdetail/C5793699) | I2C | Not found | 4.91 | Untested | Separate UVA, UVB and UVC channels |
| [VEML6075](https://jlcpcb.com/partdetail/C75329) | I2C | Not found | 3.41 | Untested | Discontinued |
| [SI1145-M01-GM](https://jlcpcb.com/partdetail/C3678548) | I2C | Estimates UV from visible/IR | 6.60 | Untested | Estimates UV from visible and infrared light; not a UV sensor |
| [GUVA-S12SD](https://jlcpcb.com/partdetail/C7200747) | analogue (no I2C) | Not found | 14.63 | Untested |  |

### All Noise

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [ICS-43434](https://jlcpcb.com/partdetail/C5656610) | I2S | Not found | 4.25 | Untested |  |
| [ICS-43432](https://jlcpcb.com/partdetail/C574021) | I2S | Not found | 9.52 | Untested |  |
| [INMP441](https://jlcpcb.com/partdetail/C5438445) <SensorInfo s="INMP441"/> | I2S | Not found | 25.03 | Untested |  |
| [SPH0645LM4H-B](https://jlcpcb.com/partdetail/C255205) | I2S | Not found | 0.04 | Untested |  |
| [IM72D128V01XTMA1](https://jlcpcb.com/partdetail/C5119248) | PDM | Not found | 3.04 | Untested | IP57 dust and water resistant |
| [IM73D122V01XTMA1](https://jlcpcb.com/partdetail/C5563886) | PDM | Not found | 2.55 | Untested |  |
| [IM69D130V01](https://jlcpcb.com/partdetail/C536262) | PDM | Not found | 3.78 | Untested |  |
| [MMICT5838-00-012](https://jlcpcb.com/partdetail/C7230692) | PDM | Not found | 7.48 | Untested |  |
| [MSM261S4030H0R](https://jlcpcb.com/partdetail/C2840615) | I2S | Not found | 1.92 | Untested |  |
| I2C decibel meter module | I2C | Not found | Not found | Untested | Ready-made dB(A) module, about US$30 to 50 |

### All Power Monitoring

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [INA260AIPWR](https://jlcpcb.com/partdetail/C2155885) | I2C | ±0.15 % after 1000 h at 150 °C | 6.98 | Untested | Built-in shunt |
| [INA226](https://jlcpcb.com/partdetail/C49851) <SensorInfo s="INA226"/> | I2C | Not found | 0.66 | Untested |  |
| [INA228AIDGSR](https://jlcpcb.com/partdetail/C2887910) | I2C | Not found | 5.67 | Untested | 85 V, with energy counter |
| [INA237AIDGSR](https://jlcpcb.com/partdetail/C2864837) | I2C | Not found | 1.87 | Untested |  |
| [INA236AIDDFR](https://jlcpcb.com/partdetail/C5443912) | I2C | Not found | 1.91 | Untested |  |
| [INA232AIDDFR](https://jlcpcb.com/partdetail/C5447660) | I2C | Not found | 1.16 | Untested |  |
| [INA234AIYBJR](https://jlcpcb.com/partdetail/C4371066) | I2C | Not found | 1.61 | Untested |  |
| [INA230AIRGTR](https://jlcpcb.com/partdetail/C882784) | I2C | Not found | 1.63 | Untested |  |
| [INA231AIYFDR](https://jlcpcb.com/partdetail/C2653841) | I2C | Not found | 1.42 | Untested |  |
| [INA745BIRELR](https://jlcpcb.com/partdetail/C35213810) | I2C | Not found | 1.63 | Untested | Built-in shunt |
| [INA3221AIRGVR](https://jlcpcb.com/partdetail/C181255) | I2C | Not found | 1.68 | Untested | Three channels |
| [INA219](https://jlcpcb.com/partdetail/C138706) <SensorInfo s="INA219"/> | I2C | Not found | 1.01 | Supported, untested |  |
| [PAC1934T-I/JQ](https://jlcpcb.com/partdetail/C623960) | I2C | Not found | 3.07 | Untested | Four channels |
| [PAC1954T-E/4MX](https://jlcpcb.com/partdetail/C3687526) | I2C | Not found | 4.74 | Untested | Four channels |
| [LTC2945CUD#TRPBF](https://jlcpcb.com/partdetail/C683678) | I2C | Not found | 11.88 | Untested |  |
| [ISL28022FRZ-T](https://jlcpcb.com/partdetail/C5741743) | I2C | Not found | 2.11 | Untested |  |

### All VOC, NOx and Other Gases

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [SGP41](https://jlcpcb.com/partdetail/C3659325) <SensorInfo s="SGP41"/> | I2C | Relative index only | 7.16 | Supported, untested | VOC and NOx |
| [SGP40](https://jlcpcb.com/partdetail/C2874215) <SensorInfo s="SGP40"/> | I2C | Relative index only | 7.49 | Untested | VOC |
| [BME690](https://jlcpcb.com/partdetail/C42431867) | I2C/SPI | Pressure ±1 hPa/yr; gas-score drift 0.012 F1/yr | 9.92 | Untested |  |
| [BME688](https://jlcpcb.com/partdetail/C3664478) | I2C/SPI | Pressure ±1.0 hPa/yr; gas-score drift 0.012 F1/yr | 11.50 | Untested |  |
| [BME680](https://jlcpcb.com/partdetail/C125972) <SensorInfo s="BME680"/> | I2C/SPI | Pressure ±1.0 hPa/yr, RH 0.5 %/yr | 10.87 | Tested | Gas reading not recommended |
| [ENS160-BGLM](https://jlcpcb.com/partdetail/C3659288) | I2C/SPI | Not found | 5.70 | Untested |  |
| [ENS161](https://jlcpcb.com/partdetail/C20416840) | I2C/SPI | Not found | 0.50 | Untested |  |
| [AGS10](https://jlcpcb.com/partdetail/C3012632) | I2C | Not found | 1.62 | Untested |  |
| [ZMOD4410AI1R](https://jlcpcb.com/partdetail/C5342493) | I2C | Not found | 12.39 | Untested |  |
| [SFA40-D-R1](https://jlcpcb.com/partdetail/C54863645) | I2C | Not found | 23.34 | Untested | Formaldehyde |

### All Multi-Sensor Modules

| Part | Bus | Drift | US$ | Status | Notes |
|------|-----|-------|-----|--------|-------|
| [SEN55](https://jlcpcb.com/partdetail/C7000491) <SensorInfo s="SEN55"/> | I2C | PM 1.25 µg/m³/yr | 25.65 | Untested | PM, VOC, NOx, humidity, temperature |
| [SEN65-SIN-T](https://jlcpcb.com/partdetail/C52202591) | I2C | PM 1.25 µg/m³/yr | 24.18 | Untested | PM, VOC, NOx, humidity, temperature |
| SEN54 <SensorInfo s="SEN54"/> | I2C | PM 1.25 µg/m³/yr (SEN5x datasheet) | Not found | Untested | PM, VOC, NOx, humidity, temperature |
| [SEN68](https://jlcpcb.com/partdetail/C55491211) <SensorInfo s="SEN68"/> | I2C | PM 2 µg/m³/yr (preliminary SEN6x datasheet) | 50.90 | Untested | PM, VOC, NOx, formaldehyde, humidity, temperature. No CO2. Preliminary datasheet |
| [SEN69C-SIN-T](https://jlcpcb.com/partdetail/C55491212) | I2C | Not found | 62.47 | Untested |  |
| SEN66 <SensorInfo s="SEN66"/> | I2C | PM 2 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years (stress max ±(5 ppm + 2 %)) | Not found | Untested | PM, VOC, NOx, CO2, humidity, temperature. Preliminary datasheet |
| [SEN63C-SIN-T](https://jlcpcb.com/partdetail/C52088895) | I2C | PM 2 µg/m³/yr | 26.35 | Untested | PM, CO2, humidity, temperature. Preliminary datasheet |
| [SEN62-SIN-T](https://jlcpcb.com/partdetail/C54308787) | I2C | PM 2 µg/m³/yr | 16.92 | Untested | PM, humidity, temperature |

## Datasheets

### Temperature & Humidity
- [SHT4x — SHT40, SHT41, SHT45 (Sensirion)](/datasheets/SHT4x.pdf)
- [TMP117 (Texas Instruments)](/datasheets/TMP117.pdf)
- [SHTC3 (Sensirion)](/datasheets/SHTC3.pdf)
- [AHT20 (Aosong)](/datasheets/AHT20.pdf)

### CO2
- [SCD30 (Sensirion)](/datasheets/SCD30.pdf)
- [SCD4x — SCD40, SCD41 (Sensirion)](/datasheets/SCD4x.pdf)
- [CM1106-C (Winsen)](/datasheets/CM1106-C.pdf)

### Pressure
- [BMP390 (Bosch)](/datasheets/BMP390.pdf)
- [BMP388 (Bosch)](/datasheets/BMP388.pdf)
- [BMP581 (Bosch)](/datasheets/BMP581.pdf)
- [BMP585 (Bosch)](/datasheets/BMP585.pdf)
- [BMP580 (Bosch product page)](https://www.bosch-sensortec.com/products/environmental-sensors/pressure-sensors/bmp580/)
- [LPS22HH (STMicroelectronics)](/datasheets/LPS22HH.pdf)
- [MS5611 (TE Connectivity)](/datasheets/MS5611.pdf)
- [BME280 (Bosch)](/datasheets/BME280.pdf)
- [BMP280 (Bosch)](/datasheets/BMP280.pdf)

### Particulate Matter
- [SPS30 (Sensirion)](/datasheets/SPS30.pdf)
- [PMS5003 (Plantower)](/datasheets/PMS5003.pdf)
- [SDS011 (Nova Fitness)](/datasheets/SDS011.pdf)

### Air Quality (VOC/NOx)
- [SGP41 (Sensirion)](/datasheets/SGP41.pdf)
- [SGP40 (Sensirion)](/datasheets/SGP40.pdf)
- [BME680 (Bosch)](/datasheets/BME680.pdf)

### Light & UV
- [TSL2591 (ams-OSRAM)](/datasheets/TSL2591.pdf)
- [LTR-390UV (Lite-On)](/datasheets/LTR-390UV.pdf)
- [BH1750 (ROHM)](/datasheets/BH1750.pdf)

### Power Monitoring
- [INA226 (Texas Instruments)](/datasheets/INA226.pdf)
- [INA219 (Texas Instruments)](/datasheets/INA219.pdf)

### Noise
- [INMP441 (InvenSense/TDK)](/datasheets/INMP441.pdf)

### Multi-Sensor Modules
- [SEN5x — SEN54, SEN55 (Sensirion)](/datasheets/SEN5x.pdf)
- [SEN6x — SEN66, SEN68 (Sensirion)](/datasheets/SEN6x.pdf)

### Other
- [Aliexpress C8 CO2 Sensor](/datasheets/Aliexpress%20C8%20CO2%20Sensor.pdf)
