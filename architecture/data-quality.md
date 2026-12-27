# Data Quality

## Validation Pipeline

Readings pass through multiple validation stages:

| Stage | What it Catches | Action |
|---|---|---|
| **Pydantic model** (storage broker) | Missing required fields, wrong types | Reject with 422 |
| **Geocoding check** (storage broker) | Missing `geo_country` / `geo_subdivision` | Reject (counter incremented) |
| **Deduplication** (ingester + ClickHouse) | Duplicate readings from mesh flooding or multi-path delivery | Skip silently |
| **Content-based ID** (ClickHouse `ReplacingMergeTree`) | Same reading ingested by multiple stations | Last-write-wins dedup at query time with `FINAL` |

## Combining Readings from Several Sensors

Stations store every reading as it arrives. Sensors are combined only when figures are worked out for display, so combining never alters or discards a sensor's data.

### Why the median

Low-cost sensors fail in ways that produce extreme values: a sensor in direct sun, a CO₂ sensor that has lost its calibration, a loose wire. A mean moves with every such value. The median takes the middle one.

| Three CO₂ sensors in one room | Mean | Median |
|---|---|---|
| 610, 625, 640 ppm | 625 ppm | 625 ppm |
| 610, 625, 1900 ppm (one faulty) | 1045 ppm | 625 ppm |

This needs at least three sensors. With two, the median is the midpoint between them, the same as the mean: nothing can say which of the two is wrong. A third sensor settles it.

### What Respiro's dashboard shows

| Figure | Sensors | How they are combined |
|---|---|---|
| Area card and its panel (sensors sharing a name) | Those with a live reading of that type | Median |
| Indoor and Outdoor Air Quality boxes | All live indoor, or outdoor, sensors | Median |
| Air quality graphs (CO₂, particulates, VOC, NOx) | As for the graph's box | Median of each sensor's average in each time slot |
| Headline pressure and its graph | All selected sensors, as pressure is the same indoors and out | Median of each sensor's average in each time slot |
| Headline temperature and humidity | Outdoor sensors | Mean |
| Swarm comparison | Nearby sensors in the same map cell | Median |

Voltage and battery level describe one board rather than the place it is in, so they are never combined: they appear against each sensor in the area panel. The battery percentage there is the live reading, and the line beside it covers the selected timeframe. A sensor that is reporting is shown with a mains plug and **PWR** when it sends no battery level, or sends a level over 100, which is how Meshtastic marks a node on external power or charging. A board that is not reporting shows `--` beside its battery history. Meshtastic battery level and voltage are stored for nodes that also send environmental readings.

A reading is **live** while it is younger than its data source's reporting limit, for example 10 minutes for WeSense sensors and 61 minutes for Meshtastic. An offline sensor never mixes into a live figure. The dashboard's time range buttons change the graphs and the sensor count on each area card, which counts the sensors that sent one of the card's readings in the selected timeframe. They do not change the live figures.

The area panel's history graph draws each sensor separately. The sensor list under it holds the sensors on the graph, those with the selected reading type in the selected timeframe, in the same colours.

The panels behind the headline figures and the Air Quality boxes list sensors and nearby peers the same way: those with the selected reading in the selected timeframe. The Air Quality panel's selector offers every reading your selected indoor, or outdoor, sensors have sent in that timeframe. Up to 24 hours it plots every reading; over 7 days each point is one sensor's 2-hour average, and over 30 days its 6-hour average, which keeps the graph quick on small hardware.

## Peer Verification

A single sensor cannot show that it is right. Several independent sensors close together can, so Respiro compares each sensor with the others in the same map cell: a hexagon of about 36 km² (H3 resolution 6).

| Live sensors in the cell | Status |
|---|---|
| Fewer than 5 | Unverified |
| 5 or 6 | Peer Verified |
| 7 or more | Super Swarm |

Only live sensors count, anyone's as well as yours, so the status reflects who is reporting now and does not follow the time range buttons. Temperature and humidity are compared between outdoor sensors only. Pressure is compared between indoor and outdoor sensors, as it is the same in both.

In a verified cell, a reading further than 1.5 times the interquartile range outside the middle half of its peers is flagged as an outlier. It is flagged, never altered or discarded.

To verify your area, add sensors near yours: your own, or a neighbour's.

## Known Data Quality Challenges

**Sensor drift:** Sensors degrade over time. A PM2.5 sensor may read 20% high after a year of outdoor exposure. WeSense stores `calibration_status` per reading (from the sensor firmware) and `sensor_model` to enable post-hoc correction by researchers, but does not currently apply corrections in the pipeline.

**Stuck sensors:** A sensor reporting the same value indefinitely (e.g., 0°C for a week) is likely malfunctioning. Currently not detected automatically.

**GPS glitches:** A sensor reporting coordinates in the ocean or on the wrong continent. The geocoder will assign a country/subdivision, but the result will be wrong. Currently not detected automatically.

**Bad actors:** A malicious ingester could sign and submit fabricated readings. The Ed25519 trust model means every reading is traceable to its signing ingester. Revoking an ingester's key in the trust list allows consumers to exclude all its readings retroactively — including from already-archived Parquet files (the trust snapshot records revocation status).

## Data Quality Flags

The ClickHouse schema includes a `data_quality_flag` column (`LowCardinality(String)`, default `'unvalidated'`). This supports future automated quality assessment without modifying readings — the flag is metadata about the reading, not part of the reading itself.

<!-- TODO: Implement automated data quality checks. Candidates:
  - Stuck sensor detection: flag readings where value hasn't changed in N hours
  - Range validation: flag readings outside physically plausible bounds (e.g., temperature > 60°C, PM2.5 > 1000 µg/m³)
  - Spatial outlier detection: flag readings that differ significantly from nearby sensors
  - Temporal outlier detection: flag sudden jumps that don't correlate with weather events
  These should write to data_quality_flag, not drop readings — bad data is still data, and the flag enables researchers to decide what to include. -->
