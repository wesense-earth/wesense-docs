# CO2 Calibration

::: info We are still learning
Calibrating CO2 sensors well is difficult, and this page changes as better information comes to light. If you have calibrated CO2 sensors professionally, please [get in touch](https://github.com/wesense-earth/wesense-docs/issues) and help us.
:::

## Why it is needed

An SCD30 or SCD4x measures how much infrared light CO2 absorbs. Two things move that measurement:

- **A one-off shift** from soldering, shipping or knocks. One calibration after installation removes it.
- **Slow drift** as the sensor ages. A calibration done today does nothing about drift that happens later.

The WeSense firmware leaves automatic calibration **off** for both sensors. A node stays on its stored calibration until you change it.

## Two assumptions that go wrong

**"Outdoor air is 400 ppm."** Sensirion's [automatic calibration](https://sensirion.com/media/documents/33C09C07/620638B8/Sensirion_SCD30_Field_Calibration.pdf) takes the lowest level the sensor sees to be 400 ppm. The [global average](https://gml.noaa.gov/ccgg/trends/global.html) was 425 ppm in September 2026, and it rises every year. Local air also differs from the average: traffic, buildings, plants and the time of day all move it. A sensor calibrated this way reads low.

**"Indoor air gets fresh."** A room is not outdoor air because a window has been open. People, pets and gas appliances keep the level above outdoors, and nothing tells the sensor how close it got. Without a reference meter, do not assume any indoor air has a known level.

## Ways to calibrate

Best first:

| Method | Reference | Limits |
|---|---|---|
| Bag of known gas | The figure on the gas certificate | Needs a cylinder |
| Beside a reference meter | The meter's reading | Only as good as the meter |
| Outdoors | The current outdoor figure, not 400 | Local air differs from the average by an unknown amount |
| Automatic (ASC) | Assumes 400 ppm | Needs real outdoor air at least weekly; reads low |

A manual calibration is the `sensor/scd30/calibrate` or `sensor/scd4x/calibrate` [command](/getting-started/managing-your-sensor) with the true level in ppm. It is stored on the sensor until the next one, so a wrong figure makes a good sensor wrong.

### Bag of known gas

You need a cylinder of CO2 mixture with a certified concentration between 400 and 2000 ppm, a gas-tight bag, and a cable or battery to keep the node running inside it.

1. Put the running node in the bag and seal it around the cable.
2. Fill the bag with the gas and squeeze it empty, three times over, to flush out room air.
3. Fill it again, leaving it soft rather than tight, and seal it. Keep your breath away from the opening.
4. Wait until the reading stops changing, at least 3 minutes.
5. Send the calibrate command with the certified figure.

## Indoor and outdoor sensors

**Indoors.** Leave automatic calibration off unless the room reaches outdoor air every week, as an office emptied and ventilated each weekend might. Calibrate by hand, and check it again every few months.

**Outdoors.** The sensor sees real outdoor air, but that air is not 400 ppm. Calibrate by hand with a known gas or beside a reference meter. Automatic calibration pulls the lowest reading of each period to 400 and hides real differences between places.

## How often

Sensirion gives no interval. We have found no review paper on this, and no long-term study of the SCD30 or SCD4x against a reference. The closest evidence is for a different sensor, the SenseAir K30:

- [Cai and others, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11085240/) found drift of up to 0.4 ppm a day, under 0.1 ppm for most units, and recommend calibrating at least every three months to stay within 3 ppm.
- [Cai and others, 2025](https://amt.copernicus.org/articles/18/4871/2025/), a 30-month outdoor study, recommends every three months and no longer than six.

Those targets are much tighter than the rated accuracy of an SCD30, which is [±30 ppm plus 3 % of the reading](/datasheets/SCD30.pdf). Treat three to six months as a sensible interval for **checking**, not a proven rule for these sensors.
