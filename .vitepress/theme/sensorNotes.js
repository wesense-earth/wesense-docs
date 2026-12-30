// One entry per sensor, shown by <SensorInfo s="..."/>. Edit here and every icon updates.
// "Not found" means no statement either way was found.

export const headings = ['Drift', 'Maintenance', 'Temporary Errors', 'Permanent Damage', 'Evidence']

// Arguments follow the order of `headings`.
const note = (...values) => {
  if (values.length !== headings.length) throw new Error(`Sensor note needs ${headings.length} values: ${values}`)
  return values
}

const none = 'Not found'
const nothing = 'Nothing routine'
const maker = 'Manufacturer only; no independent long-term study found'
const datasheet = 'Manufacturer datasheet only'

const sht4x = note(
  'Typically under 0.2 %RH and 0.03 °C per year',
  nothing,
  'Humidity reads high after long spells above 80 %RH (about +3 %RH after 60 hours), then clears in drier air',
  'Solvent vapour or liquid can leave humidity reading wrong; no safe amount is published. Acids and other reactive chemicals can damage it',
  maker
)

const sen5x = note(
  'PM: up to 1.25 µg/m³ per year (1.25% above 100 µg/m³). VOC/NOx: relative index only',
  'Nothing by hand; the fan cleans itself weekly',
  'Conditions outside the recommended range reduce performance until they pass',
  'Conditions beyond the absolute limits can permanently reduce gas sensitivity or damage it',
  datasheet
)

const sen6x = note(
  'PM: up to 2 µg/m³ per year (2% above 100 µg/m³). CO2: typically 5 ppm + 0.5% per year after five years, with calibration',
  'CO2 needs fresh air at least weekly with automatic calibration on',
  'Conditions outside the recommended range reduce performance until they pass',
  'Conditions beyond the absolute limits can permanently reduce gas sensitivity or damage it',
  datasheet
)

const sgp = note(
  'Gives a relative index, not an absolute level',
  'Nothing by hand; relies on a software algorithm',
  none,
  none,
  datasheet
)

// Extra sources shown under a note, for parts with no public datasheet.
export const links = {
  BMP580: [
    ['Sale listing', 'https://jlcpcb.com/partdetail/C22391138'],
    ['Maker\'s product page', 'https://www.bosch-sensortec.com/products/environmental-sensors/pressure-sensors/bmp580/']
  ]
}

const noFigure = note('No figure found. That is the only reason this part is not recommended', none, none, none, none)
const unread = note('Not recommended only because we have no drift figure for it: we have not read a datasheet that gives one', none, none, none, none)

export const sensors = {
  'GXHT40AD': noFigure,
  'HPP845E031R4': noFigure,
  'AS6221': noFigure,
  'ADT7420': noFigure,
  'ADT7422': noFigure,
  'TMP112': noFigure,
  'P3T1755': noFigure,
  'MAX30205': noFigure,
  'STTS22H': noFigure,
  'Sunrise 006-0-0008': noFigure,
  'CM1107N': noFigure,
  'T6793': noFigure,
  'BMV080': noFigure,
  'HPMA115S0-HLO': noFigure,
  'MS583730BA01-50': noFigure,
  'LPS25HB': noFigure,
  'HSFPAR004A': noFigure,
  'AHT30': unread,
  'CHT40MEMS': unread,
  'CHT832x': unread,
  'ACD1200': unread,
  'C8 CO2 sensor (AliExpress)': unread,
  'ILPS28QS': unread,
  'MPL3115A2R1': unread,
  'HSPPAD132A': unread,
  'ICP-10125': unread,
  'SEN69C': unread,
  TMP117: note('±0.03 °C in an accelerated test (1000 hours at 150 °C)', nothing, none, none, datasheet),
  SHT45: sht4x,
  SHT41: sht4x,
  SHT40: sht4x,
  SCD30: note('±50 ppm over its lifetime, with calibration', 'Automatic calibration needs regular fresh air. Without it, recalibrate by hand; no interval is published', none, none, datasheet),
  SCD4x: note('Typically 5 ppm + 0.5% per year after five years, with calibration', 'Automatic calibration needs fresh air weekly. Without it, recalibrate by hand; no interval is published', 'Less accurate below 10 %RH', none, datasheet),
  SPS30: note('Up to 1.25 µg/m³ per year (1.25% above 100 µg/m³)', 'Nothing by hand; the fan cleans itself weekly while powered', none, none, datasheet),
  INA226: note(none, nothing, none, none, datasheet),
  INA219: note(none, nothing, none, none, datasheet),
  MS5611: note('±1 hPa per year', nothing, 'Offset after soldering, at least two thirds recovered within 7 days', 'Washing the circuit board can damage it', datasheet),
  BMP390: note('±0.16 hPa over 12 months', 'One offset correction after soldering, which shifts it up to 0.8 hPa', none, none, datasheet),
  BMP388: note('±0.33 hPa over 12 months', 'One offset correction after soldering, which shifts it up to 1.0 hPa', none, none, datasheet),
  BMP581: note('±0.1 hPa over a year', nothing, 'Offset after soldering, about ±0.3 hPa', 'Bosch says to keep liquids and small particles off it', datasheet),
  BMP580: note('±0.1 hPa over 12 months (maker\'s web page; the sale listing gives no drift figure)', nothing, none, none, 'No public datasheet. Sold as JLCPCB C22391138, which claims ±0.75 hPa absolute and ±0.06 hPa relative accuracy'),
  BMP585: note('±0.15 hPa over a year', nothing, 'Offset after soldering, about ±0.35 hPa', 'Survives household chemicals, but Bosch says to avoid contact with liquids', datasheet),
  LPS22HH: note('±0.33 hPa per year', nothing, 'Offset after soldering, about ±0.5 hPa', none, datasheet),
  BMP280: note('±1.0 hPa over 12 months', 'One-time offset calibration', none, 'Soldering can shift the offset (-0.5 to +2 hPa)', datasheet),
  TSL2591: note(none, nothing, none, none, datasheet),
  'LTR-390UV': note(none, nothing, none, none, datasheet),
  INMP441: note(none, nothing, none, 'Water in the sound port, blown air or ultrasonic cleaning can damage it', datasheet),
  SEN54: sen5x,
  SEN55: sen5x,
  SEN66: sen6x,
  SEN68: note('PM: up to 2 µg/m³ per year (2% above 100 µg/m³), from a preliminary datasheet', 'Nothing by hand; the fan cleans itself weekly', 'Conditions outside the recommended range reduce performance until they pass', 'Conditions beyond the absolute limits can permanently reduce gas sensitivity or damage it', datasheet),
  SGP41: sgp,
  SGP40: sgp,
  BME680: note('Humidity 0.5 %RH and pressure ±1.0 hPa per year', 'Gas readings need the maker\'s software to correct their baseline', none, 'Siloxanes in indoor air can disturb the gas sensor', datasheet),
  PMS5003: note('Drifted during a 320-day field study', 'Needs periodic cleaning', none, none, 'Independent field study'),
  SDS011: note('Not found; laser service life is up to 8000 hours', 'Needs periodic cleaning', none, none, datasheet),
  AHT20: note('Not found; the maker claims stability without a figure', nothing, none, none, datasheet),
  'CM1106-C': note('Relies on automatic correction, with no drift figure', 'Needs fresh air within each 15-day calibration cycle', none, none, datasheet)
}
