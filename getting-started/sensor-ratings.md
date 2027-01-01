# How We Rate Sensors

Each sensor has a stability score and a maintenance score. The years and errors behind the stability score are our own estimates, calculated from the makers' figures. We have not tested any sensor for that long, and the makers do not promise these results.

## Stability Stars

| Stars | Stays within our limits for |
|---|---|
| 5-star | 25 years or more |
| 4-star | 10 years or more |
| 3-star | 5 years or more |
| 2-star | 1 year or more |
| 1-star | less than 1 year |

Our limits are on drift, which is how far a reading moves from where it started:

| Reading | Limit |
|---|---|
| Humidity | ±5 %RH |
| Temperature | ±1 °C |
| Pressure | ±2 hPa |
| CO2 | ±100 ppm |
| Particulates (PM) | ±10 µg/m³ |

## Maintenance Score

| Score | What you do |
|---|---|
| 0 | Nothing, ever |
| 1 | One thing, once, at setup |
| 2 | Something now and then |
| 3 | Something regularly |

## How the Years Are Calculated

Where the maker gives a drift per year, we divide our limit by it and round down. The SHT45 drifts less than 0.2 %RH and 0.03 °C a year, so humidity gives 25 years and temperature gives 33. A sensor gets the shortest of its results, here 25 years. This assumes drift builds up evenly.

Some temperature sensor makers give the drift after a number of hours in a hot oven instead. We convert that to the same ageing at 25 °C using the Arrhenius equation, with a cautious activation energy of 0.5 eV. 1000 hours at 150 °C comes to about 35 years. We do not extend the figure beyond the period tested.

The SCD4x drift figure applies after five years, so we add those five, and take a reading of 500 ppm. The SCD30 maker gives the total drift over a rated life of 15 years, so we use 15 years.

## Error After That Time

The limits cover drift only. A sensor also has some error on the day you fit it, so the tables show the two added together, after "then". For the SHT45 after 25 years:

| Reading | Starting accuracy | Drift | Then |
|---|---|---|---|
| Humidity | ±1.0 %RH | 25 × 0.2 = 5 %RH | ±6 %RH |
| Temperature | ±0.1 °C | 25 × 0.03 = 0.75 °C | ±0.85 °C |

Starting accuracy is the maker's typical figure near room temperature, or their headline figure if they give no typical one. CO2 is worked out at 500 ppm and particulates at low levels. "Drift" after a number means we have no starting accuracy, so it is the drift alone. A reading with no drift figure is left out.

## Typical and Maximum

Most makers publish only a typical drift, marked "(typical)" in the tables. Some parts will do worse. "(maximum)" means the maker gives the figure as a limit.

The two can be far apart. The SHT31 and SHT35 have a typical humidity drift of 0.25 %RH a year and a maximum of 0.5 %RH, which would cut 20 years to 10. Sensirion publishes no maximum for SHT4x humidity drift, and 0.2 %RH is exactly enough for 5 stars.

## What Is Not Included

- Shifts from soldering, shipping or knocks.
- Contamination from solvents and other vapours, and temporary errors in damp air. See [Calibration and Contamination](/getting-started/sensor-accuracy).
- Failure of the sensor, board or case. The years are about drift, not how long the part will last.

## Scores Without a Figure

"(est.)" marks a score we have judged from datasheets and reviews. We use it for light, UV, noise, power monitoring and gas sensors, where there is no published figure we can set a limit against.

## Priorities

| Priority | Stability | Maintenance |
|---|---|---|
| 0: Best in class | 5-star, calculated | 0 |
| 1: Recommended | 4-star or better | 0 or 1 |
| 2: Recommended | 3-star | 0 or 1 |

A judged score can reach Priority 1 at best, and only for the types with no figures at all. In other types a sensor without a figure is not listed. We also leave out all-in-one modules, reference instruments, obsolete parts and anything that needs attention again and again.

## Order Within a Type

"Our pick" is the one we judge best, whether or not we have tested it. A "cheaper alternative" is listed straight after the sensor it can replace. It is as stable, and usually less accurate. Other sensors are numbered from choice 2, by priority, then tested before untested, then stars and years. Accuracy does not change the stars or the priority.

## Reading the Tables

The **i** beside a sensor shows its drift, maintenance, temporary errors, permanent damage and evidence. "Not found" means we found no statement either way.

The status under each name is one of:

| Status | Meaning |
|---|---|
| Supported and tested | The firmware reads it and we have run it. The row is shaded green. |
| Supported, to be tested | The firmware reads it, but we have not run it. |
| Support planned | A pick, or a cheaper alternative, that the firmware does not read yet. We aim to add and test it. |
| Not yet supported | The firmware does not read it. |

- **Drift** is the maker's figure.
- **Power** is for the bare sensor at 25 °C: measuring, idle and supply voltage. Breakout boards often draw more.
- **Chip** is the price of one bare part at JLCPCB in US$. **Board** is a ready-made module in NZ$, mostly from AliExpress (December 2026). A Qwiic board costs more but saves soldering, which can shift a reading.

The lists change as parts appear or are discontinued, and as testing or new evidence moves a sensor up or down.
