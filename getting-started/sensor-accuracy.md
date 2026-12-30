# Calibration and Contamination

How sensors lose accuracy, what you have to do about it, and how to fix it. It supports the notes beside each sensor in [Recommended Sensors](/getting-started/recommended-sensors).

## Calibration: once, regularly or never

Two different things move a reading away from the truth:

- **A one-off shift** from soldering, shipping or knocks. Correct it once, after the sensor is in its final place, and the correction stays.
- **Slow drift** as the sensor ages. A one-off correction does nothing about drift that happens afterwards.

| Sensor kind | What it needs |
|---|---|
| SHT4x temperature and humidity, SPS30 particles, MS5611 pressure | No calibration by you |
| BMP390 pressure | One optional offset correction after assembly, for the soldering shift |
| SCD30 and SCD4x CO2 | Fresh air regularly, or a manual recalibration |

CO2 sensors have their own page: [CO2 Calibration](/getting-started/co2-calibration).

## Contamination: humidity sensors

A humidity sensor reads water soaking into a thin plastic film. Solvent vapour soaks into the same film, and the sensor cannot tell the two apart, so humidity reads wrong. Some of it leaves again in clean air. Some sticks and does not.

This section follows Sensirion's [handling instructions](https://storage.googleapis.com/com-sensirion-headless-stage/documents/6D95AA80/6840311F/HT_Handling_Instructions_SHTxx.pdf) for SHT sensors. They give **no safe distance, amount or time**: only that stronger and longer is worse, and that ventilation helps.

### Everyday situations

| Situation | What is known | What to do |
|---|---|---|
| Painting indoors, sensor about 10 m away | No published figure | Air the house. Compare the sensor with another one afterwards |
| Painting in the same room, or fresh paint on or in the sensor's case | Strong or long exposure to solvent vapour can do lasting harm | Move the sensor well away until the smell has gone. Let paint dry fully before fitting it |
| Cleaning brushes with turpentine or thinners nearby | Turpentine is not named; solvents as a group are a risk | Do it outside or well away from the sensor |
| Alcohol, hand sanitiser or cleaning spray on or next to the sensor | Alcohols and cleaning agents are named as harmful | Never spray or wipe the sensor |
| Washing the circuit board with solvent | Can cause drift or complete failure | Do not wash a board with the sensor on it |
| Glue, silicone, resin or hot glue in the case | Many give off vapour while curing | Let them cure fully in fresh air before fitting the sensor |
| Ammonia, peroxide or acid fumes, strong ozone | Reactive chemicals can damage the sensor for good | Keep the sensor away from them |

### Checking a sensor

Put it beside another humidity sensor for a day, away from the source, and compare. A difference that was not there before, and does not shrink over a few days, points to contamination. If you have no record from before, compare anyway: two good sensors side by side should agree closely.

### Fixing a sensor

There is no calibration to reset on an SHT sensor. In order:

1. **Leave it in fresh air** for a few days and compare again.
2. **Recondition it:** 10 hours at 100 to 105 °C in very dry air (under 5 %RH), then 12 hours at 20 to 30 °C and about 75 %RH. A closed box over a saturated salt solution gives that humidity. Cables and connectors on a breakout board may not survive the heat.
3. **Replace it** if it still reads wrong.

SHT4x sensors also have a built-in heater that helps drive contaminants off. The WeSense firmware does not run it.

## Damp air

Long spells above 80 %RH make an SHT4x read high for a while, for example by 3 %RH after 60 hours. It clears by itself in drier air. See the [SHT4x datasheet](/datasheets/SHT4x.pdf).
