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
| **SPS30** <SensorInfo s="SPS30"/> | PM2.5/PM10 | None | 5-star | Excellent (1) | $43 |
| **INA226** <SensorInfo s="INA226"/> | Power | None | 5-star | Excellent (1) | $4-10 |
| **BMP390** <SensorInfo s="BMP390"/> | Pressure | One-time offset (optional) | 4-star | Very Good (2) | $5-12 |
| **TSL2591** <SensorInfo s="TSL2591"/> | Light | None | 4-star | Very Good (2) | $4-8 |
| **LTR-390UV** <SensorInfo s="LTR-390UV"/> | UV | None | 4-star | Very Good (2) | $12 |
| **INMP441** <SensorInfo s="INMP441"/> | Noise | None (needs DSP) | 3-star | High (4)* | $2-6 |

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
| **SEN55** <SensorInfo s="SEN55"/> | Multi (PM/VOC/NOx/T/H) | None | 4-star | All-in-one convenience. No CO2. VOC/NOx components have drift caveats. | $65-80 |
| **INA219** <SensorInfo s="INA219"/> | Power | None | 5-star | Same stability as INA226, lower precision. Budget option. | $1-5 |

---

## Supported But Not Recommended

These sensors are supported by the firmware and we will log data from them if present, but we do not recommend purchasing them for new builds due to maintenance or drift concerns.

| Sensor | Type | Maint Score | Stability | Why Not Recommended |
|--------|------|-------------|-----------|---------------------|
| **SGP41** <SensorInfo s="SGP41"/> | VOC/NOx | High (4) | 2-star | Provides relative index only, not absolute measurements. Relies on algorithmic compensation. Useful for detecting sudden changes but not reliable for long-term absolute readings. |
| **SGP40** <SensorInfo s="SGP40"/> | VOC | High (4) | 2-star | Same as SGP41 but without NOx. |
| **BME680** <SensorInfo s="BME680"/> | VOC + T/H/P | Medium (3.5) | 2-star | VOC requires 48h burn-in and BSEC library. T/H/P sensors are low priority compared to dedicated sensors. |
| **PMS5003** <SensorInfo s="PMS5003"/> | PM | Low (4.5) | 2-star | Drifts due to optical fouling. Requires periodic cleaning. Lifespan limited by internal fan. Use SPS30 instead. |
| **SDS011** <SensorInfo s="SDS011"/> | PM | Low (4.5) | 2-star | Same drift and cleaning issues as PMS5003. |
| **AHT20** <SensorInfo s="AHT20"/> | T/H | Low (4.5) | 2-star | Moderate drift. Poor long-term confidence. Use SHT4x instead. |
| **BMP280** <SensorInfo s="BMP280"/> | Pressure | Good (2) | 3-star | High solder drift risk. Needs one-time offset calibration. Use BMP390 or MS5611 instead. |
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
| **SEN68** <SensorInfo s="SEN68"/> | PM + VOC + NOx + CO2 + T/H | Yes (SCD4x-based) | Premium | $80-100 |

All SEN modules are factory calibrated with no ongoing maintenance. The CO2-equipped modules (SEN66/68) benefit from one-time FRC on installation.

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
