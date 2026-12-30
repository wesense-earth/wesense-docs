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

Priorities 0, 1 and 2 are below. [All Sensors](/getting-started/all-sensors) lists every sensor we have compared, and can be sorted by column.

- **Tested**: run by WeSense. **Supported, untested**: the firmware has a driver for it, but we have not run it. **Untested**: neither.
- **Drift** is the maker's figure, not one we have measured. Accelerated tests (hours at high temperature) cannot be compared with per-year figures. "Not found" does not mean the part does not drift.
- **Power** is for the bare sensor at 25°C: while measuring, idle and supply voltage. Breakout boards add regulators and LEDs that often draw more.
- **Price** in NZ$ is a typical module; in US$ it is a single chip at JLCPCB (December 2026).

We have not measured any sensor's drift. Scores apply the two tables below to what each maker publishes and to reviews. **(est.)** means the maker publishes no drift figure, so the score is judged from comparable sensors and from what the datasheet asks of the owner.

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

<SensorTable priority="0" />

### Priority 1: Recommended

These are the sensors we recommend for new builds. All have zero ongoing maintenance and minimal or no drift, except that CO2 sensors need [fresh air or an occasional calibration](/getting-started/co2-calibration). These are excellent sensors and are what we recommend you buy if you can afford them.

<SensorTable priority="1" />

*Noise sensors have no zero-maintenance option due to DSP requirements. Component is stable.

**Note on 4-star stability:** the TSL2591 and LTR-390UV makers publish no drift figure, and nothing we have found supports a 5-star score for any light or UV sensor. They are still zero-maintenance.

Particulate sensors use far more power than anything else because of the fan. On a battery, run one briefly every 10-15 minutes and sleep it in between.

### Priority 2: Recommended

The best of the alternatives. The untested ones are the next to order and try; the WeSense firmware does not read most of them yet. The board marked GY-63 is an MS5611, which is in [All Sensors](/getting-started/all-sensors).

<SensorTable priority="2" />

## All Sensors

Every other sensor we have compared, including the ones we do not recommend and why, is in [All Sensors](/getting-started/all-sensors).
