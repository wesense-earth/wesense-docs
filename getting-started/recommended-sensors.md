---
outline: [2, 3]
---

## What to Buy

One sensor for each thing you want to measure. Shaded rows are sensors we have tested.

Check the status under each name before you buy. The SPS30, INA226, TSL2591, LTR-390UV, BMP581, BMP580, BMP585 and IM73D122 need firmware newer than `v1.0.0-alpha.24`; the [web flasher](https://wesense.earth/flasher/) offers released versions.

This page changes as sensors change: new parts appear, old ones are discontinued, and testing or new evidence can move a sensor up or down.

<SensorTable priority="pick" />

## Sensor Selection Philosophy

A WeSense map is built from many sensors that nobody looks after. What matters is that each one keeps reading the same way for years, so we choose on two things before accuracy:

- **Stability**: how long you can leave a sensor before its readings have drifted further than we accept.
- **Maintenance**: what you have to do to keep it that way.

Accuracy comes after both. A sensor that is slightly off but never moves is more use than a very accurate one that wanders.

Select the **i** beside a sensor to see its drift, maintenance, temporary errors, permanent damage and evidence. "Not found" means we found no statement either way. [Calibration and Contamination](/getting-started/sensor-accuracy) explains how sensors lose accuracy and how to fix them, and [Why Durability Over Accuracy](/data/why-durability-over-accuracy) gives the evidence behind this approach.

### Stability Stars

| Stars | Stays within our limits for |
|---|---|
| 5-star | 25 years or more |
| 4-star | 10 years or more |
| 3-star | 5 years or more |
| 2-star | 1 year or more |
| 1-star | less than 1 year |

### Maintenance Score

| Score | What you do |
|---|---|
| **0** | Nothing, ever |
| **1** | One thing, once, at setup |
| **2** | Something now and then |
| **3** | Something regularly |

### How the Years Are Worked Out

**The years are our own calculated estimates.** We have not tested any sensor over these periods, and no maker promises them. They come from the maker's drift figure and a limit we chose for how far a reading may wander:

| Reading | Limit |
|---|---|
| Humidity | ±5 %RH |
| Temperature | ±1 °C |
| Pressure | ±2 hPa |
| CO2 | ±100 ppm |
| Particulates (PM) | ±10 µg/m³ |

- **A drift per year:** limit divided by drift. 0.2 %RH per year against 5 %RH gives 25 years. This assumes drift builds up evenly.
- **An oven test:** some temperature makers give the drift after hours in a hot oven instead. We convert the test to the same ageing at 25 °C with the Arrhenius equation, using an activation energy of 0.5 eV, a cautious assumption. 1000 hours at 150 °C comes to about 35 years. We count only the period the test covers and do not extend it.
- **CO2 figures that start later:** the SCD4x figure applies after five years, so we add those five, and take a reading of 500 ppm.
- **A sensor that measures several things** gets the shortest of its results. Shifts from soldering happen once and are not counted.

**(est.)** marks a score we have judged instead of calculated, from datasheets and reviews. It is used where there is no figure to work from. Nobody publishes one we can set a limit against for light, UV, noise, power monitoring or gas sensors.

### What Each Priority Needs

| Priority | Stability | Maintenance |
|---|---|---|
| **0: Best in class** | 5-star, calculated | 0 |
| **1: Recommended** | 4-star or better | 0 or 1 |
| **2: Recommended** | 3-star | 0 or 1 |

Every sensor that meets a row is listed there, numbered within its type: **Our pick**, then choice 2, 3 and so on. The numbers go by priority. **Our pick** is the best one we know of, whether or not we have tested it, and cheaper parts that are as stable come next. A judged score can reach Priority 1 at best, and only for the types that have no figures at all; for the other types a sensor without a figure is not listed. All-in-one modules, reference instruments and obsolete parts are left out. Sensors that need attention again and again are never recommended.

### Reading the Tables

- **Supported and tested**: the firmware reads it and we have run it; these rows are shaded green.
- **Supported, to be tested**: the firmware reads it, but we have not run it.
- **Support planned**: a pick, or a cheaper equal, that the firmware does not read yet. We aim to add and test it.
- **Not yet supported**: the firmware does not read it.
- **Drift** is the maker's figure, not one we have measured.
- **Power** is for the bare sensor at 25°C: while measuring, idle and supply voltage. Breakout boards add regulators and LEDs that often draw more.
- **Price** is given two ways. **Chip** is one bare part at JLCPCB in US$, for putting on your own board. **Board** is a ready-made module in NZ$, mostly AliExpress listings (December 2026); a Qwiic board costs more but saves you soldering, which can shift a sensor's reading. A cheaper chip does not always mean a cheaper board. A cheaper backup sits under the sensor it can replace.

[All Sensors](/getting-started/all-sensors) lists every sensor we have compared, and can be sorted by column.

---

## Sensors by Priority

### Priority 0: Best in Class

<SensorTable priority="0" />

### Priority 1: Recommended

<SensorTable priority="1" />

CO2 sensors need [fresh air or a calibration](/getting-started/co2-calibration) once when you set them up.

### Priority 2: Recommended

<SensorTable priority="2" />

Particulate sensors use far more power than anything else because of the fan. On a battery, run one briefly every 10-15 minutes and sleep it in between.

The board marked GY-63 is an MS5611. It drifts too much for these lists and is in [All Sensors](/getting-started/all-sensors).
