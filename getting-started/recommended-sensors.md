---
outline: [2, 3]
---

## Sensor Selection Philosophy

When selecting sensors for WeSense, we prioritise in this order:

1. **Zero Maintenance** - Consumer sensors must work out of the box and stay accurate for years. If a sensor drifts, requires periodic calibration, or needs cleaning, it is not suitable for consumer deployment.

2. **Long-Term Stability** - Drift is the enemy. A sensor that is +-1C accurate but never drifts beats a +-0.1C sensor that drifts +-2C over a year.

3. **Accuracy** - Only matters after maintenance and stability are satisfied. The difference between +-0.2C and +-0.3C is irrelevant if both sensors are stable.

Select the **i** beside a sensor to see its drift, maintenance, temporary errors, permanent damage and evidence. "Not found" means we found no statement either way. [Calibration and Contamination](/getting-started/sensor-accuracy) explains how sensors lose accuracy and how to fix them.

Read [Why Durability Over Accuracy](/data/why-durability-over-accuracy) for the detailed evidence behind this approach.

### Reading the Tables

Every sensor we have compared is in one of the four priority groups below.

- **Tested**: run by WeSense. **Supported, untested**: the firmware has a driver for it, but we have not run it. **Untested**: neither.
- **Drift** is the maker's figure, not one we have measured. Accelerated tests (hours at high temperature) cannot be compared with per-year figures. "Not found" does not mean the part does not drift.
- **Power** is for the bare sensor at 25°C: while measuring, idle and supply voltage. Breakout boards add regulators and LEDs that often draw more.
- **Price** in NZ$ is a typical module; in US$ it is a single chip at JLCPCB (December 2026).

"Not rated" means we have not given the sensor a score.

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

## Sensors by Priority

### Priority 0: Best in Class

Priority 0 sensors are special affordable best-in-class sensors with lifetime drift avoidance, no maintenance, zero calibration requirements and higher accuracy than Priority 1 sensors.

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **TMP117** <SensorInfo s="TMP117"/><br>Tested<br>*Temperature Only* | 5-star<br>Excellent (1) | ±0.03 °C after 1000 h at 150 °C | 135 uA (3.5 uA average at 1 reading/s)<br>Idle: 0.15 uA<br>1.8-5.5V | NZ$20-26<br>[PDF](/datasheets/TMP117.pdf) · [Listing](https://jlcpcb.com/partdetail/C699536) | Temperature only; pair it with a humidity sensor |

### Priority 1: Recommended

These are the sensors we recommend for new builds. All have zero ongoing maintenance and minimal or no drift, except that CO2 sensors need [fresh air or an occasional calibration](/getting-started/co2-calibration). These are excellent sensors and are what we recommend you buy if you can afford them.

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SHT45** <SensorInfo s="SHT45"/><br>Tested<br>*Temperature and Humidity* | 5-star<br>Excellent (1) | RH <0.2 %/yr, T <0.03 °C/yr | 320 uA (2.2 uA average at 1 reading/s)<br>Idle: 0.08 uA<br>1.08-3.6V. Heater off. The heater draws up to 100 mA | NZ$11-22<br>[PDF](/datasheets/SHT4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C5360602) | Filtered version (AD1F) recommended |
| **SCD30** <SensorInfo s="SCD30"/><br>Tested<br>*CO2* | 5-star<br>Excellent (1.5) | ±50 ppm over lifetime with calibration | 19 mA average (1 reading/2s), 75 mA peak<br>Idle: not specified<br>3.3-5.5V | NZ$15-20<br>[PDF](/datasheets/SCD30.pdf) · [Listing](https://jlcpcb.com/partdetail/C1519271) | One-time FRC recommended. Dual-channel NDIR, for indoor air quality |
| **SPS30** <SensorInfo s="SPS30"/><br>Untested<br>*Particulate Matter* | 5-star<br>Excellent (1) | Max ±1.25 µg/m³/yr (±1.25 % above 100) | 55 mA, 80 mA while the fan starts<br>Idle: 38 uA sleep, 330 uA idle<br>4.5-5.5V. Needs 8-30s to start; longer in clean air | NZ$43<br>[PDF](/datasheets/SPS30.pdf) · [Listing](https://jlcpcb.com/partdetail/C5900567) | Dust, smoke and pollen. The fan cleans itself weekly |
| **INA226** <SensorInfo s="INA226"/><br>Untested<br>*Power Monitoring* | 5-star<br>Excellent (1) | Not found | 330 uA<br>Idle: 0.5 uA<br>2.7-5.5V | NZ$4-10<br>[PDF](/datasheets/INA226.pdf) · [Listing](https://jlcpcb.com/partdetail/C49851) |  |
| **BMP390** <SensorInfo s="BMP390"/><br>Tested<br>*Pressure* | 4-star<br>Very Good (2) | ±0.16 hPa/12 months; solder up to 0.8 | 3.2-46 uA at 1 reading/s (by oversampling)<br>Idle: 1.4 uA<br>1.65-3.6V | NZ$5-12<br>[PDF](/datasheets/BMP390.pdf) · [Listing](https://jlcpcb.com/partdetail/C2684802) | One-time offset (optional) |
| **TSL2591** <SensorInfo s="TSL2591"/><br>Untested<br>*Light* | 4-star<br>Very Good (2) | Not found | 275 uA<br>Idle: 2.3 uA<br>2.7-3.6V | NZ$4-8<br>[PDF](/datasheets/TSL2591.pdf) · [Listing](https://jlcpcb.com/partdetail/C176812) |  |
| **LTR-390UV** <SensorInfo s="LTR-390UV"/><br>Untested<br>*UV* | 4-star<br>Very Good (2) | Not found | 110 uA<br>Idle: 1 uA<br>1.7-3.6V. At 2.8V | NZ$12<br>[PDF](/datasheets/LTR-390UV.pdf) · [Listing](https://jlcpcb.com/partdetail/C492374) |  |
| **INMP441** <SensorInfo s="INMP441"/><br>Untested<br>*Noise* | 3-star<br>High (4)* | Not found | 2.2 mA<br>Idle: 4.5 uA<br>1.62-3.63V. At 3.3V | NZ$2-6<br>[PDF](/datasheets/INMP441.pdf) · [Listing](https://jlcpcb.com/partdetail/C5438445) | I2S only. Needs signal processing to give decibels |

*Noise sensors have no zero-maintenance option due to DSP requirements. Component is stable.

**Note on 4-star stability:** BMP390, TSL2591, and LTR-390UV have 4-star stability because no 5-star option exists in their categories. They are still zero-maintenance but may exhibit very minor drift over many years.

Particulate sensors use far more power than anything else because of the fan. On a battery, run one briefly every 10-15 minutes and sleep it in between.

### Priority 2: Alternatives

Sensors worth considering: drift close to the Priority 1 pick or already supported by our firmware, and, for types where no maker publishes drift (light, UV, noise, power), no known problem. Several beat a Priority 1 pick on paper but have not been run or are not read by the firmware yet.

#### Temperature and Humidity

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SHT41** <SensorInfo s="SHT41"/><br>Tested | 5-star<br>Excellent (1) | RH <0.2 %/yr, T <0.03 °C/yr | 320 uA (2.2 uA average at 1 reading/s)<br>Idle: 0.08 uA<br>1.08-3.6V. Heater off. The heater draws up to 100 mA | NZ$4-8<br>[PDF](/datasheets/SHT4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C7461861) | Same stability as SHT45, just lower accuracy. Budget option. |
| **SHT43**<br>Supported, untested | Not rated | RH <0.2 %/yr, T <0.01 °C/yr | — | US$8.42<br>[PDF](/datasheets/SHT4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C7461864) | Calibration traceable to ISO 17025 |
| **HDC3022**<br>Untested | Not rated | RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr | — | US$5.87<br>[Listing](https://jlcpcb.com/partdetail/C17434731) | Filter cover. Can correct RH offset with its heater |
| **HDC3020**<br>Untested | Not rated | RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr | — | US$1.93<br>[Listing](https://jlcpcb.com/partdetail/C7472806) | Can correct RH offset with its heater |
| **SHT40** <SensorInfo s="SHT40"/><br>Tested | 5-star<br>Excellent (1) | RH <0.25 %/yr, T <0.03 °C/yr | 320 uA (2.2 uA average at 1 reading/s)<br>Idle: 0.08 uA<br>1.08-3.6V. Heater off. The heater draws up to 100 mA | US$3-8<br>[PDF](/datasheets/SHT4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C2848306) | Same stability and typical accuracy as SHT41, with a wider worst-case humidity error. |
| **SHT31**<br>Untested | 4-star<br>Excellent (1) | RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max | — | US$4.59<br>[Listing](https://jlcpcb.com/partdetail/C80862) |  |
| **SHT35**<br>Untested | Not rated | RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max | — | US$9.93<br>[Listing](https://jlcpcb.com/partdetail/C2832040) |  |
| **SHT85**<br>Untested | Not rated | RH <0.25 %/yr, T <0.03 °C/yr max | — | US$34.55<br>[Listing](https://jlcpcb.com/partdetail/C779800) | Pluggable and filtered |
| **SHTC3**<br>Untested | 5-star<br>Excellent (1) | RH <0.25 %/yr, T <0.02 °C/yr | — | US$2.37<br>[PDF](/datasheets/SHTC3.pdf) · [Listing](https://jlcpcb.com/partdetail/C2880044) |  |
| **SHT20**<br>Untested | Not rated | RH <0.25 %/yr, T <0.02 °C/yr | — | US$5.77<br>[Listing](https://jlcpcb.com/partdetail/C53865) |  |
| **SHT21**<br>Untested | Not rated | RH <0.25 %/yr, T <0.02 °C/yr | — | US$9.02<br>[Listing](https://jlcpcb.com/partdetail/C45324640) |  |
| **HDC2010**<br>Untested | Not rated | RH ±0.25 %/yr | — | US$0.86<br>[Listing](https://jlcpcb.com/partdetail/C477922) |  |
| **HDC1080**<br>Untested | Not rated | RH ±0.25 %/yr | — | US$3.17<br>[Listing](https://jlcpcb.com/partdetail/C82227) |  |
| **ENS210**<br>Untested | Not rated | RH 0.25 %/yr, T 0.005 °C/yr | — | US$1.65<br>[Listing](https://jlcpcb.com/partdetail/C2991202) | The temperature figure is unusually low |
| **SI7021**<br>Untested | 3-star<br>Good (2.5) | RH <0.25 %/yr | — | US$8.68<br>[Listing](https://jlcpcb.com/partdetail/C132603) |  |
| **GXHT30C**<br>Untested | Not rated | RH <0.25 %/yr, T <0.03 °C/yr | — | US$0.95<br>[Listing](https://jlcpcb.com/partdetail/C2913569) |  |

#### Temperature Only

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **MAX31889**<br>Untested | Not rated | 0.015 °C after 1000 h at 70 °C | — | US$7.57<br>[Listing](https://jlcpcb.com/partdetail/C7460595) | Accelerated test, not comparable with the TI figures |
| **TMP116**<br>Untested | Not rated | ±0.02 °C after 300 h at 150 °C | — | US$2.41<br>[Listing](https://jlcpcb.com/partdetail/C2691433) | Shorter test than TMP117 and TMP119 |
| **TMP119**<br>Untested | Not rated | ±0.03 °C after 1000 h at 150 °C | — | US$3.88<br>[Listing](https://jlcpcb.com/partdetail/C22428347) |  |
| **STS40**<br>Untested | Not rated | <0.03 °C/yr | — | US$0.70<br>[Listing](https://jlcpcb.com/partdetail/C3663556) |  |
| **STS35**<br>Untested | Not rated | Max <0.03 °C/yr | — | US$2.48<br>[Listing](https://jlcpcb.com/partdetail/C7461886) |  |
| **TMP1075DR**<br>Untested | Not rated | 0.0625 °C after 500 h at 150 °C | — | US$7.75<br>[Listing](https://jlcpcb.com/partdetail/C2878381) |  |

#### CO2

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SCD41** <SensorInfo s="SCD4x"/><br>Tested | 4-star<br>Very Good (1.5) | ±(5 ppm + 0.5 %)/yr with ASC | 15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)<br>Idle: not specified<br>2.4-5.5V. At 3.3V. 175 mA peak | NZ$20-53<br>[PDF](/datasheets/SCD4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C3659362) | One-time FRC recommended. PAS technology, slightly less stable than SCD30's dual-channel NDIR. |
| **SCD40** <SensorInfo s="SCD4x"/><br>Tested | 4-star<br>Very Good (1.5) | ±(5 ppm + 0.5 %) extra after five years with ASC | 15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)<br>Idle: not specified<br>2.4-5.5V. At 3.3V. 175 mA peak | NZ$20-53<br>[PDF](/datasheets/SCD4x.pdf) · [Listing](https://jlcpcb.com/partdetail/C3659421) | One-time FRC recommended. PAS technology, slightly less stable than SCD30's dual-channel NDIR. |
| **SCD43**<br>Supported, untested | Not rated | ±(5 ppm + 0.5 %)/yr | — | US$17.84<br>[Listing](https://jlcpcb.com/partdetail/C50182965) |  |
| **PASCO2V01**<br>Untested | Not rated | 1 %/yr of reading with ABOC on | — | US$56.19<br>[Listing](https://jlcpcb.com/partdetail/C3659366) | Also needs a 12 V supply |

#### Particulate Matter

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SEN50**<br>Untested | Not rated | Max 1.25 µg/m³/yr (1.25 % above 100) | — | US$16.49<br>[PDF](/datasheets/SEN5x.pdf) · [Listing](https://jlcpcb.com/partdetail/C7000490) |  |

#### Pressure

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **BMP581** <SensorInfo s="BMP581"/><br>Untested | Not rated | ±0.1 hPa/yr; solder ±0.3 | — | US$2.21<br>[PDF](/datasheets/BMP581.pdf) · [Listing](https://jlcpcb.com/partdetail/C5362283) | Not protected against liquid. The WeSense firmware does not read it yet |
| **BMP580** <SensorInfo s="BMP580"/><br>Untested | Not rated | ±0.1 hPa/yr | — | US$1.21<br>[Listing](https://jlcpcb.com/partdetail/C22391138) | No public datasheet; figure from Bosch's website. The WeSense firmware does not read it yet |
| **ICP-20100**<br>Untested | Not rated | ±0.1 hPa/yr | — | US$1.75<br>[Listing](https://jlcpcb.com/partdetail/C5343527) | One distributor lists it as obsolete |
| **SPA06-003**<br>Untested | Not rated | ±0.1 hPa/12 months; solder ±0.3 | — | US$0.74<br>[Listing](https://jlcpcb.com/partdetail/C30589048) | Maker's claim, no independent check |
| **SPL07-003**<br>Untested | Not rated | ±0.1 hPa/12 months | — | US$0.88<br>[Listing](https://jlcpcb.com/partdetail/C3253727) | Maker's claim, no independent check |
| **BMP585** <SensorInfo s="BMP585"/><br>Untested | Not rated | ±0.15 hPa/yr (Bosch website: ±0.2) | — | US$3.58<br>[PDF](/datasheets/BMP585.pdf) · [Listing](https://jlcpcb.com/partdetail/C18184976) | Gel-filled, liquid resistant. The WeSense firmware does not read it yet |
| **LPS22HH** <SensorInfo s="LPS22HH"/><br>Untested | Not rated | ±0.33 hPa/yr; solder ±0.5 | — | US$5.20<br>[PDF](/datasheets/LPS22HH.pdf) · [Listing](https://jlcpcb.com/partdetail/C2827824) |  |
| **BMP388** <SensorInfo s="BMP388"/><br>Supported, untested | 4-star<br>Very Good (2) | ±0.33 hPa/12 months | — | [PDF](/datasheets/BMP388.pdf) | One-time offset (optional). About twice the BMP390's rated drift. |
| **SPL16-001**<br>Untested | Not rated | 0.5 hPa/12 months | — | US$3.63<br>[Listing](https://jlcpcb.com/partdetail/C2684430) |  |
| **MS5611 (GY-63)** <SensorInfo s="MS5611"/><br>Tested | 4-star<br>Very Good (2) | ±1 hPa/yr | 0.9-12.5 uA at 1 reading/s (by oversampling)<br>Idle: 0.02 uA<br>1.8-3.6V. 1.4 mA peak | NZ$7<br>[PDF](/datasheets/MS5611.pdf) · [Listing](https://jlcpcb.com/partdetail/C15639) | The breakout board marked GY-63 is an MS5611. Drifts about six times more per year than the BMP390, by their datasheets. |

#### Light

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **VEML7700**<br>Untested | 2-star<br>High (4) | Not found | — | US$1.08<br>[Listing](https://jlcpcb.com/partdetail/C504893) | Reported erratic above 70,000 lux |
| **VEML6030**<br>Untested | Not rated | Not found | — | US$0.78<br>[Listing](https://jlcpcb.com/partdetail/C132182) |  |
| **VEML6035**<br>Untested | Not rated | Not found | — | US$1.49<br>[Listing](https://jlcpcb.com/partdetail/C2655158) |  |
| **OPT3004**<br>Untested | Not rated | Not found | — | US$0.80<br>[Listing](https://jlcpcb.com/partdetail/C5220076) | Close match to the human eye |
| **OPT4001**<br>Untested | Not rated | Not found | — | US$1.99<br>[Listing](https://jlcpcb.com/partdetail/C17612395) |  |
| **OPT3001**<br>Untested | Not rated | Not found | — | US$27.00<br>[Listing](https://jlcpcb.com/partdetail/C2876782) |  |
| **LTR-329ALS-01**<br>Untested | Not rated | Not found | — | US$0.55<br>[Listing](https://jlcpcb.com/partdetail/C284894) |  |
| **LTR-303ALS-01**<br>Untested | Not rated | Not found | — | US$0.53<br>[Listing](https://jlcpcb.com/partdetail/C364577) |  |
| **BH1750FVI**<br>Untested | 3-star<br>Good (2) | Not found | — | US$0.92<br>[PDF](/datasheets/BH1750.pdf) · [Listing](https://jlcpcb.com/partdetail/C78960) |  |
| **BH1730FVC**<br>Untested | Not rated | Not found | — | US$0.59<br>[Listing](https://jlcpcb.com/partdetail/C79616) |  |
| **APDS-9306-065**<br>Untested | Not rated | Not found | — | US$0.88<br>[Listing](https://jlcpcb.com/partdetail/C2649498) |  |
| **AS7341**<br>Untested | Not rated | Not found | — | US$7.51<br>[Listing](https://jlcpcb.com/partdetail/C2649486) | 11 spectral channels |
| **TSL25721FN**<br>Untested | Not rated | Not found | — | US$2.23<br>[Listing](https://jlcpcb.com/partdetail/C22413983) |  |

#### UV

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **AS7331**<br>Untested | Not rated | Not found | — | US$4.91<br>[Listing](https://jlcpcb.com/partdetail/C5793699) | Separate UVA, UVB and UVC channels |

#### Noise

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **ICS-43434**<br>Untested | Not rated | Not found | — | US$4.25<br>[Listing](https://jlcpcb.com/partdetail/C5656610) | I2S only. |
| **ICS-43432**<br>Untested | Not rated | Not found | — | US$9.52<br>[Listing](https://jlcpcb.com/partdetail/C574021) | I2S only. |
| **SPH0645LM4H-B**<br>Untested | 3-star<br>Very High (5) | Not found | — | US$0.04<br>[Listing](https://jlcpcb.com/partdetail/C255205) | I2S only. |
| **IM72D128**<br>Untested | Not rated | Not found | — | US$3.04<br>[Listing](https://jlcpcb.com/partdetail/C5119248) | PDM only. IP57 dust and water resistant |
| **IM73D122**<br>Untested | Not rated | Not found | — | US$2.55<br>[Listing](https://jlcpcb.com/partdetail/C5563886) | PDM only. |
| **IM69D130V01**<br>Untested | Not rated | Not found | — | US$3.78<br>[Listing](https://jlcpcb.com/partdetail/C536262) | PDM only. |
| **MMICT5838-00-012**<br>Untested | Not rated | Not found | — | US$7.48<br>[Listing](https://jlcpcb.com/partdetail/C7230692) | PDM only. |
| **MSM261S4030H0R**<br>Untested | Not rated | Not found | — | US$1.92<br>[Listing](https://jlcpcb.com/partdetail/C2840615) | I2S only. |

#### Power Monitoring

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **INA260AIPWR**<br>Untested | Not rated | ±0.15 % after 1000 h at 150 °C | — | US$6.98<br>[Listing](https://jlcpcb.com/partdetail/C2155885) | Built-in shunt |
| **INA228**<br>Untested | Not rated | Not found | — | US$5.67<br>[Listing](https://jlcpcb.com/partdetail/C2887910) | 85 V, with energy counter |
| **INA237**<br>Untested | Not rated | Not found | — | US$1.87<br>[Listing](https://jlcpcb.com/partdetail/C2864837) |  |
| **INA236**<br>Untested | Not rated | Not found | — | US$1.91<br>[Listing](https://jlcpcb.com/partdetail/C5443912) |  |
| **INA232**<br>Untested | Not rated | Not found | — | US$1.16<br>[Listing](https://jlcpcb.com/partdetail/C5447660) |  |
| **INA234**<br>Untested | Not rated | Not found | — | US$1.61<br>[Listing](https://jlcpcb.com/partdetail/C4371066) |  |
| **INA230**<br>Untested | Not rated | Not found | — | US$1.63<br>[Listing](https://jlcpcb.com/partdetail/C882784) |  |
| **INA231**<br>Untested | Not rated | Not found | — | US$1.42<br>[Listing](https://jlcpcb.com/partdetail/C2653841) |  |
| **INA745**<br>Untested | Not rated | Not found | — | US$1.63<br>[Listing](https://jlcpcb.com/partdetail/C35213810) | Built-in shunt |
| **INA3221**<br>Untested | Not rated | Not found | — | US$1.68<br>[Listing](https://jlcpcb.com/partdetail/C181255) | Three channels |
| **INA219** <SensorInfo s="INA219"/><br>Supported, untested | 5-star<br>Excellent (1) | Not found | 0.7 mA<br>Idle: 6 uA<br>3.0-5.5V | NZ$1-5<br>[PDF](/datasheets/INA219.pdf) · [Listing](https://jlcpcb.com/partdetail/C138706) | Same stability as INA226, lower precision. Budget option. |
| **PAC1934T-I/JQ**<br>Untested | Not rated | Not found | — | US$3.07<br>[Listing](https://jlcpcb.com/partdetail/C623960) | Four channels |
| **PAC1954T-E/4MX**<br>Untested | Not rated | Not found | — | US$4.74<br>[Listing](https://jlcpcb.com/partdetail/C3687526) | Four channels |
| **LTC2945CUD#TRPBF**<br>Untested | Not rated | Not found | — | US$11.88<br>[Listing](https://jlcpcb.com/partdetail/C683678) |  |
| **ISL28022FRZ-T**<br>Untested | Not rated | Not found | — | US$2.11<br>[Listing](https://jlcpcb.com/partdetail/C5741743) |  |

#### Multi-Sensor Modules

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SEN55** <SensorInfo s="SEN55"/><br>Untested | 4-star<br>Very Good (1.5) | PM 1.25 µg/m³/yr | 63 mA (6.8 mA gas and T/H only)<br>Idle: 2.6 mA<br>4.5-5.5V | NZ$65-80<br>[PDF](/datasheets/SEN5x.pdf) · [Listing](https://jlcpcb.com/partdetail/C7000491) | All-in-one convenience. No CO2. VOC/NOx components have drift caveats. |
| **SEN65**<br>Untested | Not rated | PM 1.25 µg/m³/yr | — | US$24.18<br>[Listing](https://jlcpcb.com/partdetail/C52202591) | PM, VOC, NOx, humidity, temperature |
| **SEN54** <SensorInfo s="SEN54"/><br>Untested | 4-star<br>Very Good (2) | PM 1.25 µg/m³/yr (SEN5x datasheet) | 63 mA (6.5 mA gas and T/H only)<br>Idle: 0.7 mA<br>4.5-5.5V | [PDF](/datasheets/SEN5x.pdf) | PM, VOC, NOx, humidity, temperature |
| **SEN68** <SensorInfo s="SEN68"/><br>Untested | 4-star<br>Very Good (1.5) | PM 2 µg/m³/yr (preliminary SEN6x datasheet) | 75 mA<br>Idle: 3.3 mA<br>3.3V | US$50.90<br>[PDF](/datasheets/SEN6x.pdf) · [Listing](https://jlcpcb.com/partdetail/C55491211) | PM, VOC, NOx, formaldehyde, humidity, temperature. No CO2. Preliminary datasheet |
| **SEN66** <SensorInfo s="SEN66"/><br>Untested | 4-star<br>Very Good (2) | PM 2 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years (stress max ±(5 ppm + 2 %)) | 90 mA<br>Idle: 3.3 mA<br>3.3V | [PDF](/datasheets/SEN6x.pdf) | PM, VOC, NOx, CO2, humidity, temperature. Preliminary datasheet |
| **SEN63C**<br>Untested | Not rated | PM 2 µg/m³/yr | — | US$26.35<br>[PDF](/datasheets/SEN6x.pdf) · [Listing](https://jlcpcb.com/partdetail/C52088895) | PM, CO2, humidity, temperature. Preliminary datasheet |
| **SEN62**<br>Untested | Not rated | PM 2 µg/m³/yr | — | US$16.92<br>[Listing](https://jlcpcb.com/partdetail/C54308787) | PM, humidity, temperature |

### Not Recommended

Sensors with more drift than the alternatives, no drift figure where others publish one, a need for regular care, or another drawback given in the notes. VOC sensors are here because they give a relative index, not a measurement; use CO2 and particulates as the main indicators of air quality.

#### Temperature and Humidity

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **FHT40-DD**<br>Untested | Not rated | RH <0.3 %/yr | — | US$0.96<br>[Listing](https://jlcpcb.com/partdetail/C51901045) |  |
| **GXHTC3C**<br>Untested | Not rated | RH <0.5 %/yr, T <0.02 °C/yr | — | US$0.74<br>[Listing](https://jlcpcb.com/partdetail/C2913568) |  |
| **HTU21D**<br>Untested | Not rated | RH 0.5 %/yr, T 0.04 °C/yr | — | US$1.39<br>[Listing](https://jlcpcb.com/partdetail/C83479) |  |
| **HTS221**<br>Untested | Not rated | RH 0.5 %/yr, T 0.05 °C/yr | — | US$5.32<br>[Listing](https://jlcpcb.com/partdetail/C91142) |  |
| **BME280**<br>Untested | 3-star<br>Excellent (1) | RH 0.5 %/yr, pressure ±1.0 hPa/yr | — | US$11.70<br>[PDF](/datasheets/BME280.pdf) · [Listing](https://jlcpcb.com/partdetail/C92489) | Also measures pressure |
| **AHT21B**<br>Untested | Not rated | RH <1 %/yr, T <0.04 °C/yr | — | US$1.60<br>[Listing](https://jlcpcb.com/partdetail/C3012624) |  |
| **AHT20** <SensorInfo s="AHT20"/><br>Supported, untested | 2-star<br>Low (4.5) | RH <1 %/yr, T <0.1 °C/yr | 23 uA<br>Idle: 0.25 uA max<br>2.0-5.5V | US$0.79<br>[PDF](/datasheets/AHT20.pdf) · [Listing](https://jlcpcb.com/partdetail/C2757850) | Moderate drift. Poor long-term confidence. Use SHT4x instead. |
| **AHT25**<br>Untested | Not rated | RH <1 %/yr, T <0.1 °C/yr | — | US$1.79<br>[Listing](https://jlcpcb.com/partdetail/C3012623) |  |
| **CHT20MEMS**<br>Untested | Not rated | RH <1 %/yr, T <0.1 °C/yr | — | US$0.65<br>[Listing](https://jlcpcb.com/partdetail/C26159166) |  |
| **GXHT40AD** <SensorInfo s="GXHT40AD"/><br>Untested | Not rated | Not found | — | US$0.83<br>[Listing](https://jlcpcb.com/partdetail/C48887140) |  |
| **HPP845E031R4** <SensorInfo s="HPP845E031R4"/><br>Untested | Not rated | Not found | — | US$3.25<br>[Listing](https://jlcpcb.com/partdetail/C3664360) |  |
| **AHT30** <SensorInfo s="AHT30"/><br>Untested | Not rated | Not found | — | US$0.71<br>[Listing](https://jlcpcb.com/partdetail/C45354925) |  |
| **CHT40MEMS** <SensorInfo s="CHT40MEMS"/><br>Untested | Not rated | Not found | — | US$0.54<br>[Listing](https://jlcpcb.com/partdetail/C54305346) |  |
| **CHT832x** <SensorInfo s="CHT832x"/><br>Untested | 3-star<br>Good (2.5) | Not found | — | — | Budget capacitive part |
| **DHT22 / AM2302**<br>Untested | 1-star<br>Poor (5) | Not found | — | — | 1-wire only. Poor accuracy and stability; proprietary 1-wire bus |

#### Temperature Only

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **AS6221** <SensorInfo s="AS6221"/><br>Untested | Not rated | Not found | — | US$1.51<br>[Listing](https://jlcpcb.com/partdetail/C3663150) |  |
| **ADT7420** <SensorInfo s="ADT7420"/><br>Untested | Not rated | Not found | — | US$10.30<br>[Listing](https://jlcpcb.com/partdetail/C89843) |  |
| **ADT7422** <SensorInfo s="ADT7422"/><br>Untested | Not rated | Not found | — | US$7.89<br>[Listing](https://jlcpcb.com/partdetail/C1021554) |  |
| **MCP9808**<br>Untested | 1-star<br>Low (4) | Not found | — | US$2.20<br>[Listing](https://jlcpcb.com/partdetail/C94847) | Needs field calibration |
| **TMP112** <SensorInfo s="TMP112"/><br>Untested | Not rated | Not found | — | US$0.52<br>[Listing](https://jlcpcb.com/partdetail/C41613864) |  |
| **P3T1755** <SensorInfo s="P3T1755"/><br>Untested | Not rated | Not found | — | US$1.54<br>[Listing](https://jlcpcb.com/partdetail/C20234291) |  |
| **MAX30205** <SensorInfo s="MAX30205"/><br>Untested | Not rated | Not found | — | US$9.52<br>[Listing](https://jlcpcb.com/partdetail/C476171) | Designed for body temperature |
| **STTS22H** <SensorInfo s="STTS22H"/><br>Untested | Not rated | Not found | — | US$2.20<br>[Listing](https://jlcpcb.com/partdetail/C2969838) |  |

#### CO2

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **Sunrise 006-0-0008** <SensorInfo s="Sunrise 006-0-0008"/><br>Untested | Not rated | Not found | — | — | Sold by CO2Meter at about US$59. Maker claims a life over 15 years (web figure) |
| **CM1107N** <SensorInfo s="CM1107N"/><br>Untested | Not rated | Not found | — | — | Dual-beam NDIR, self-correction off by default. [Datasheet](https://endrich.com/Datenblätter/Sensoren/Gassensoren/CM1107N.pdf) claims a life of 10 years or more |
| **STCC4**<br>Untested | Not rated | Not found | — | US$11.31<br>[Listing](https://jlcpcb.com/partdetail/C49191471) | Accuracy only ±(100 ppm + 10%) |
| **T6793** <SensorInfo s="T6793"/><br>Untested | Not rated | Not found | — | US$46.81<br>[Listing](https://jlcpcb.com/partdetail/C6278728) |  |
| **MH-Z19B**<br>Untested | 1-star<br>Low (5) | Not found | — | US$29.55<br>[Listing](https://jlcpcb.com/partdetail/C242514) | Automatic correction |
| **S88**<br>Untested | Not rated | Not found | — | — | Relies on automatic correction. About US$123 at DigiKey |
| **ACD1200** <SensorInfo s="ACD1200"/><br>Untested | Not rated | Not found | — | US$9.65<br>[Listing](https://jlcpcb.com/partdetail/C45354800) |  |
| **CM1106-C** <SensorInfo s="CM1106-C"/><br>Tested | 1-star<br>Low (5) | Not found | Under 45 mA<br>Idle: not specified<br>4.5-5.5V | [PDF](/datasheets/CM1106-C.pdf) | Single-channel NDIR with ABC. Not recommended for 24/7 indoor spaces where fresh air exposure cannot be guaranteed. |
| **C8 CO2 sensor (AliExpress)** <SensorInfo s="C8 CO2 sensor (AliExpress)"/><br>Untested | Not rated | Not found | — | [PDF](/datasheets/Aliexpress%20C8%20CO2%20Sensor.pdf) | Unbranded module |
| **K30**<br>Untested | 2-star<br>Medium (3) | Not found | — | — | UART only. Single-channel NDIR that depends on automatic correction |
| **GMT/GMP (Vaisala)**<br>Untested | Not rated | Not found | — | — | Reference instrument, US$600 to 1,500 |

#### Particulate Matter

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **BMV080** <SensorInfo s="BMV080"/><br>Untested | Not rated | Not found | — | US$15.19<br>[Listing](https://jlcpcb.com/partdetail/C17389571) | No fan, very small |
| **SN-GCJA5**<br>Untested | Not rated | Not found | — | — | Listed as obsolete |
| **PMSA003I**<br>Untested | Not rated | Not found | — | — | About US$40 as a breakout board. Optics can foul |
| **PMS7003M**<br>Untested | Not rated | Not found | — | US$15.12<br>[Listing](https://jlcpcb.com/partdetail/C89094) | Optics can foul; same type as the PMS5003 |
| **PMS5003** <SensorInfo s="PMS5003"/><br>Tested | 2-star<br>Low (4.5) | Drifted in a 320-day field study | Up to 100 mA<br>Idle: Up to 200 uA<br>4.5-5.5V | US$16.23<br>[PDF](/datasheets/PMS5003.pdf) · [Listing](https://jlcpcb.com/partdetail/C91431) | Drifts due to optical fouling. Requires periodic cleaning. Lifespan limited by internal fan. Use SPS30 instead. |
| **SDS011** <SensorInfo s="SDS011"/><br>Untested | 2-star<br>Low (4.5) | Not found | 70 mA<br>Idle: Under 4 mA<br>5V | [PDF](/datasheets/SDS011.pdf) | Same drift and cleaning issues as PMS5003. |
| **HPMA115S0-HLO** <SensorInfo s="HPMA115S0-HLO"/><br>Untested | Not rated | Not found | — | US$16.40<br>[Listing](https://jlcpcb.com/partdetail/C2992355) |  |
| **BAM 1020 (Met One)**<br>Untested | Not rated | Not found | — | — | Regulatory reference instrument, US$20,000 or more |

#### Pressure

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **BMP384**<br>Untested | Not rated | ±0.7 hPa/12 months | — | US$2.53<br>[Listing](https://jlcpcb.com/partdetail/C5577555) | Gel-filled |
| **MS560702BA03-50**<br>Untested | Not rated | ±1 hPa/yr | — | US$4.19<br>[Listing](https://jlcpcb.com/partdetail/C97627) |  |
| **MS563702BA03-50**<br>Untested | Not rated | ±1 hPa/yr | — | US$6.84<br>[Listing](https://jlcpcb.com/partdetail/C3033010) |  |
| **LPS28DF**<br>Untested | Not rated | ±1 hPa/yr | — | US$4.75<br>[Listing](https://jlcpcb.com/partdetail/C3263277) | Water resistant |
| **LPS27HH**<br>Untested | Not rated | 1 hPa/yr; solder ±0.5 | — | US$5.27<br>[Listing](https://jlcpcb.com/partdetail/C3010792) | Water resistant |
| **LPS33**<br>Untested | Not rated | ±1 hPa | — | US$2.39<br>[Listing](https://jlcpcb.com/partdetail/C3210737) | Water resistant |
| **ICP-10111**<br>Untested | Not rated | ±1 hPa/yr | — | US$1.38<br>[Listing](https://jlcpcb.com/partdetail/C5772344) |  |
| **DPS368**<br>Untested | Not rated | ±1 hPa | — | — |  |
| **HP203B**<br>Untested | Not rated | ±1.5 hPa after 1 year | — | US$1.26<br>[Listing](https://jlcpcb.com/partdetail/C138665) |  |
| **MS583730BA01-50** <SensorInfo s="MS583730BA01-50"/><br>Untested | 4-star<br>Excellent (1.5) | Not found | — | US$9.38<br>[Listing](https://jlcpcb.com/partdetail/C2887941) | Depth sensor |
| **LPS25HB** <SensorInfo s="LPS25HB"/><br>Untested | Not rated | Not found | — | US$4.63<br>[Listing](https://jlcpcb.com/partdetail/C87898) |  |
| **HSFPAR004A** <SensorInfo s="HSFPAR004A"/><br>Untested | Not rated | Not found | — | US$2.68<br>[Listing](https://jlcpcb.com/partdetail/C470800) |  |
| **ILPS28QS** <SensorInfo s="ILPS28QS"/><br>Untested | Not rated | Not found | — | US$7.09<br>[Listing](https://jlcpcb.com/partdetail/C5267414) |  |
| **MPL3115A2R1** <SensorInfo s="MPL3115A2R1"/><br>Untested | Not rated | Not found | — | US$6.27<br>[Listing](https://jlcpcb.com/partdetail/C54429) |  |
| **HSPPAD132A** <SensorInfo s="HSPPAD132A"/><br>Untested | Not rated | Not found | — | US$12.04<br>[Listing](https://jlcpcb.com/partdetail/C351181) |  |
| **ICP-10125** <SensorInfo s="ICP-10125"/><br>Untested | Not rated | Not found | — | US$6.38<br>[Listing](https://jlcpcb.com/partdetail/C2938820) | Waterproof |
| **BMP280** <SensorInfo s="BMP280"/><br>Supported, untested | 3-star<br>Good (2) | ±1.0 hPa/yr | 2.8 uA at 1 reading/s<br>Idle: 0.1 uA<br>1.71-3.6V | [PDF](/datasheets/BMP280.pdf) | High solder drift risk. Needs one-time offset calibration. Use BMP390 or MS5611 instead. |
| **BMP180**<br>Untested | 2-star<br>Low (4.5) | Not found | — | — | Old part with temperature-related drift |

#### UV

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **VEML6075**<br>Untested | 2-star<br>High (4) | Not found | — | US$3.41<br>[Listing](https://jlcpcb.com/partdetail/C75329) | Discontinued |
| **SI1145**<br>Untested | 1-star<br>Medium (3.5) | Estimates UV from visible/IR | — | US$6.60<br>[Listing](https://jlcpcb.com/partdetail/C3678548) | Estimates UV from visible and infrared light; not a UV sensor |
| **GUVA-S12SD**<br>Untested | Not rated | Not found | — | US$14.63<br>[Listing](https://jlcpcb.com/partdetail/C7200747) | Analogue output, needs an extra converter |
| **ML8511**<br>Untested | 2-star<br>Low (4) | Not found | — | — | analogue only. Analogue output; degrades in sunlight |

#### Noise

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **I2C decibel meter module**<br>Untested | 2-star<br>Very High (5) | Not found | — | — | Ready-made dB(A) module, about US$30 to 50 |
| **MAX9814**<br>Untested | 3-star<br>Medium (3) | Not found | — | — | analogue only. Analogue microphone amplifier |

#### Power Monitoring

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **ACS712**<br>Untested | 1-star<br>Medium (3.5) | Not found | — | — | analogue only. Analogue Hall sensor, noisy, needs offset calibration |

#### VOC and Gas

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SGP41** <SensorInfo s="SGP41"/><br>Supported, untested | 2-star<br>High (4) | Relative index only | 3.0 mA<br>Idle: 34 uA<br>1.7-3.6V | US$7.16<br>[PDF](/datasheets/SGP41.pdf) · [Listing](https://jlcpcb.com/partdetail/C3659325) | Provides relative index only, not absolute measurements. Relies on algorithmic compensation. Useful for detecting sudden changes but not reliable for long-term absolute readings. |
| **SGP40** <SensorInfo s="SGP40"/><br>Untested | 2-star<br>High (4) | Relative index only | 2.6 mA<br>Idle: 34 uA<br>1.7-3.6V | US$7.49<br>[PDF](/datasheets/SGP40.pdf) · [Listing](https://jlcpcb.com/partdetail/C2874215) | Same as SGP41 but without NOx. |
| **BME690**<br>Untested | Not rated | Pressure ±1 hPa/yr; gas-score drift 0.012 F1/yr | — | US$9.92<br>[Listing](https://jlcpcb.com/partdetail/C42431867) |  |
| **BME688**<br>Untested | 2-star<br>High (4) | Pressure ±1.0 hPa/yr; gas-score drift 0.012 F1/yr | — | US$11.50<br>[Listing](https://jlcpcb.com/partdetail/C3664478) |  |
| **BME680** <SensorInfo s="BME680"/><br>Tested | 2-star<br>Medium (3.5) | Pressure ±1.0 hPa/yr, RH 0.5 %/yr | 3.7 uA at 1 reading/s without gas. With gas: 0.09 mA (every 300s), 0.9 mA (every 3s), 12 mA (every 1s)<br>Idle: 0.15 uA<br>1.71-3.6V | US$10.87<br>[PDF](/datasheets/BME680.pdf) · [Listing](https://jlcpcb.com/partdetail/C125972) | VOC requires 48h burn-in and BSEC library. T/H/P sensors are low priority compared to dedicated sensors. |
| **ENS160-BGLM**<br>Untested | Not rated | Not found | — | US$5.70<br>[Listing](https://jlcpcb.com/partdetail/C3659288) |  |
| **ENS161**<br>Untested | Not rated | Not found | — | US$0.50<br>[Listing](https://jlcpcb.com/partdetail/C20416840) |  |
| **AGS10**<br>Untested | Not rated | Not found | — | US$1.62<br>[Listing](https://jlcpcb.com/partdetail/C3012632) |  |
| **ZMOD4410AI1R**<br>Untested | Not rated | Not found | — | US$12.39<br>[Listing](https://jlcpcb.com/partdetail/C5342493) |  |
| **SFA40**<br>Untested | Not rated | Not found | — | US$23.34<br>[Listing](https://jlcpcb.com/partdetail/C54863645) | Formaldehyde |
| **Gravity gas probes (NO2, CO, O3)**<br>Untested | 3-star<br>Medium (3) | Not found | — | — | Probes wear out in about 2 years |
| **Electrochemical HCHO modules**<br>Untested | 3-star<br>Medium (3) | Not found | — | — | Probes wear out in about 2 years |
| **Electrochemical SO2 modules**<br>Untested | 3-star<br>Medium (3) | Not found | — | — | Probes wear out in about 2 years and need calibration |

#### Multi-Sensor Modules

| Sensor, Status | Stability, Maint Score | Drift | Power | Price, Datasheet | Notes |
|--------|------------------------|-------|-------|------------------|-------|
| **SEN69C** <SensorInfo s="SEN69C"/><br>Untested | Not rated | Not found | — | US$62.47<br>[Listing](https://jlcpcb.com/partdetail/C55491212) |  |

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

#### MS5611 / GY-63 (TE Connectivity) — Alternative <SensorInfo s="MS5611"/>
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

### Multi-Sensor Modules

Sensirion offers all-in-one modules that combine multiple sensors into a single package. These simplify builds at the cost of flexibility.

| Module | Sensors | CO2? | T/H Grade | Price (NZD) |
|--------|---------|------|-----------|-------------|
| **SEN54** <SensorInfo s="SEN54"/> | PM + VOC + NOx + T/H | No | Standard (+-0.45C, +-4.5%RH) | $45-55 |
| **SEN55** <SensorInfo s="SEN55"/> | PM + VOC + NOx + T/H | No | Premium (+-0.2C, +-1.5%RH) | $50-65 |
| **SEN66** <SensorInfo s="SEN66"/> | PM + VOC + NOx + CO2 + T/H | Yes (SCD4x-based) | Standard | $70-85 |
| **SEN68** <SensorInfo s="SEN68"/> | PM + VOC + NOx + formaldehyde + T/H | No | Premium | $80-100 |

All SEN modules are factory calibrated with no ongoing maintenance. The CO2-equipped SEN66 benefits from one-time FRC on installation.
