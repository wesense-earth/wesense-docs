// Every sensor, one entry each. Both sensor pages are drawn from this list.
export default [
 {
  "name": "TMP117",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Tested",
  "stability": 5,
  "maint": 0,
  "drift": "±0.03 °C after 1000 h at 150 °C",
  "power": [
   "135 uA (3.5 uA average at 1 reading/s)",
   "Idle: 0.15 uA",
   "1.8-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/TMP117.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C699536"
   ]
  ],
  "note": "",
  "specs": [
   "Temperature Accuracy: +-0.1C (from -20C to +50C)",
   "Temperature Range: -55C to +150C",
   "Resolution: 0.0078C (16-bit)",
   "I2C Address: 0x48 (default), configurable",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "TMP117",
  "chip": "US$1.48",
  "board": "NZ$10-28",
  "years": "35 years",
  "how": "oven test",
  "at": [
   ["°C", 0.05, 0, 0.03]
  ]
 },
 {
  "name": "SHT45",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Tested",
  "stability": 5,
  "maint": 0,
  "drift": "RH <0.2 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5360602"
   ]
  ],
  "note": "Accuracy: RH ±1.0 %, T ±0.1 °C. Filtered version (AD1F) recommended",
  "specs": [
   "I2C Address: 0x44 (fixed)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT45",
  "chip": "",
  "board": "NZ$10-17",
  "years": "25 years",
  "how": "yearly figure",
  "at": [
   ["%RH", 1, 0.2],
   ["°C", 0.1, 0.03]
  ]
 },
 {
  "name": "SCD30",
  "type": "CO2",
  "priority": "1",
  "status": "Tested",
  "stability": 4,
  "maint": 1,
  "drift": "CO2 ±50 ppm over lifetime with calibration",
  "power": [
   "19 mA average (1 reading/2s), 75 mA peak",
   "Idle: not specified",
   "3.3-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SCD30.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C1519271"
   ]
  ],
  "note": "One-time FRC recommended. Dual-channel NDIR, for indoor air quality",
  "specs": [
   "Range: 400-10000 ppm (specified accuracy)",
   "Accuracy: +-(30 ppm + 3% of reading)",
   "I2C Address: 0x61",
   "Technology: Dual-Channel NDIR",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD30",
  "chip": "US$53.01",
  "board": "NZ$20-50; Qwiic NZ$47-50",
  "years": "15 years",
  "how": "rated lifetime",
  "at": [
   ["ppm", 45, 0, 50]
  ],
  "basis": "rated"
 },
 {
  "name": "SPS30",
  "type": "Particulate Matter",
  "priority": "2",
  "status": "Supported, untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM max ±1.25 µg/m³/yr (±1.25 % above 100)",
  "power": [
   "55 mA, 80 mA while the fan starts",
   "Idle: 38 uA sleep, 330 uA idle",
   "4.5-5.5V. Needs 8-30s to start; longer in clean air"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SPS30.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5900567"
   ]
  ],
  "note": "Dust, smoke and pollen. The fan cleans itself weekly. Needs 5 V",
  "specs": [
   "Measurements: PM1.0, PM2.5, PM4, PM10 (ug/m3)",
   "PM1/PM2.5 accuracy: ±(5 µg/m³ + 5 %) to 100 µg/m³, ±10 % above",
   "Interface: I2C or UART",
   "I2C Address: 0x69",
   "Lifetime: 10+ years",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "SPS30",
  "chip": "",
  "board": "NZ$36-44",
  "years": "8 years",
  "how": "yearly figure",
  "at": [
   ["µg/m³", 5, 1.25]
  ],
  "basis": "maximum"
 },
 {
  "name": "INA226",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "330 uA",
   "Idle: 0.5 uA",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA226.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C49851"
   ]
  ],
  "note": "Voltage, current and power monitor with a 16-bit ADC. The firmware assumes a 0.1 ohm shunt",
  "specs": [
   "Bus Voltage: 0-36V",
   "Resolution: 16-bit ADC",
   "I2C Address: 0x40-0x4F (configurable)",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "INA226",
  "chip": "US$0.67",
  "board": "NZ$3-16",
  "estimated": true
 },
 {
  "name": "BMP390",
  "type": "Pressure",
  "priority": "1",
  "status": "Tested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.16 hPa/12 months; solder up to 0.8",
  "power": [
   "3.2-46 uA at 1 reading/s (by oversampling)",
   "Idle: 1.4 uA",
   "1.65-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP390.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2684802"
   ]
  ],
  "note": "One-time offset (optional)",
  "specs": [
   "Pressure Accuracy: +-0.03 hPa relative",
   "Pressure Range: 300-1250 hPa",
   "I2C Address: 0x76 or 0x77",
   "Calibration: One-time offset, optional"
  ],
  "info": "BMP390",
  "chip": "US$3.36",
  "board": "NZ$5-12",
  "years": "12 years",
  "how": "yearly figure",
  "under": "BMP581",
  "at": [
   ["hPa", 0.5, 0.16]
  ]
 },
 {
  "name": "TSL2591",
  "type": "Light",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "275 uA",
   "Idle: 2.3 uA",
   "2.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/deeaac5847fb14e74bbebae60472074f.pdf?productCode=C176812"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C176812"
   ]
  ],
  "note": "Very wide light range, with separate infrared channel",
  "specs": [
   "Range: 188 uLux to 88,000 Lux",
   "Channels: Visible + IR (separate)",
   "I2C Address: 0x29",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "TSL2591",
  "chip": "US$2.94",
  "board": "NZ$4-8",
  "estimated": true
 },
 {
  "name": "LTR-390UV",
  "type": "UV",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "110 uA",
   "Idle: 1 uA",
   "1.7-3.6V. At 2.8V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LTR-390UV.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C492374"
   ]
  ],
  "note": "UV index and ambient light in one chip",
  "specs": [
   "UV Resolution: 13-bit",
   "ALS Resolution: 20-bit",
   "I2C Address: 0x53",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "LTR-390UV",
  "chip": "US$3.39",
  "board": "NZ$12",
  "estimated": true
 },
 {
  "name": "INMP441",
  "type": "Noise",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "2.2 mA",
   "Idle: 4.5 uA",
   "1.62-3.63V. At 3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INMP441.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5438445"
   ]
  ],
  "note": "I2S only. Needs signal processing to give decibels. Obsolete at the maker and distributors",
  "specs": [
   "SNR: 61dB",
   "Sensitivity: -26dBFS",
   "Interface: I2S"
  ],
  "info": "INMP441",
  "chip": "",
  "board": "NZ$2-6",
  "estimated": true
 },
 {
  "name": "SHT41",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Tested",
  "stability": 5,
  "maint": 0,
  "drift": "RH <0.2 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7461861"
   ]
  ],
  "note": "Accuracy: RH ±1.8 %, T ±0.2 °C. Same stability as SHT45, just lower accuracy. Budget option.",
  "specs": [
   "I2C Address: 0x44 (fixed)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT41",
  "chip": "",
  "board": "NZ$6-11",
  "years": "25 years",
  "how": "yearly figure",
  "under": "SHT45",
  "cheaper": true,
  "at": [
   ["%RH", 1.8, 0.2],
   ["°C", 0.2, 0.03]
  ]
 },
 {
  "name": "SHT43",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Supported, untested",
  "stability": 5,
  "maint": 0,
  "drift": "RH <0.2 %/yr, T <0.01 °C/yr",
  "power": [
   "0.4 uA average",
   "Idle: 80 nA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7461864"
   ]
  ],
  "note": "Calibration traceable to ISO 17025",
  "specs": [],
  "chip": "US$8.42",
  "board": "NZ$97-146 (demo board)",
  "years": "25 years",
  "how": "yearly figure",
  "under": "SHT45",
  "at": [
   ["%RH", 1.8, 0.2],
   ["°C", null, 0.01]
  ]
 },
 {
  "name": "HDC3022",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "RH ±0.19 %/yr, T ±0.03 °C/yr",
  "power": [
   "0.7 uA average at 1 reading/s",
   "Idle: 0.36 uA",
   "1.62-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HDC3022.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17434731"
   ]
  ],
  "note": "Accuracy: RH ±0.5 %, T ±0.1 °C. Filter cover. Can correct RH offset with its heater",
  "specs": [],
  "chip": "US$5.94",
  "board": "NZ$51-54",
  "years": "26 years",
  "how": "yearly figure",
  "under": "SHT45",
  "at": [
   ["%RH", 0.5, 0.19],
   ["°C", 0.1, 0.03]
  ]
 },
 {
  "name": "HDC3020",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "RH ±0.19 %/yr, T ±0.03 °C/yr",
  "power": [
   "0.7 uA average at 1 reading/s",
   "Idle: 0.36 uA",
   "1.62-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HDC3020.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7472806"
   ]
  ],
  "note": "Can correct RH offset with its heater",
  "specs": [],
  "chip": "US$1.93",
  "board": "",
  "years": "26 years",
  "how": "yearly figure",
  "under": "SHT45",
  "at": [
   ["%RH", 0.5, 0.19],
   ["°C", 0.1, 0.03]
  ]
 },
 {
  "name": "SHT40",
  "type": "Temperature and Humidity",
  "priority": "0",
  "status": "Tested",
  "stability": 5,
  "maint": 0,
  "drift": "RH <0.2 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2848306"
   ]
  ],
  "note": "Accuracy: RH ±1.8 %, T ±0.2 °C. Same stability and typical accuracy as SHT41, with a wider worst-case humidity error.",
  "specs": [
   "I2C Address: 0x44 (most parts)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT40",
  "chip": "",
  "board": "NZ$6-11",
  "years": "25 years",
  "how": "yearly figure",
  "under": "SHT45",
  "cheaper": true,
  "at": [
   ["%RH", 1.8, 0.2],
   ["°C", 0.2, 0.03]
  ]
 },
 {
  "name": "SHT31",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max",
  "power": [
   "2.15-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT31-DIS.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C80862"
   ]
  ],
  "note": "Older Sensirion humidity generation; same drift figure as newer parts",
  "specs": [],
  "chip": "US$4.59",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "at": [
   ["%RH", 2, 0.25],
   ["°C", 0.2, 0.03]
  ]
 },
 {
  "name": "SHT35",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max",
  "power": [
   "2.15-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT35-DIS.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2832040"
   ]
  ],
  "note": "Older Sensirion humidity generation; same drift figure as newer parts",
  "specs": [],
  "chip": "US$9.93",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 1.5, 0.25],
   ["°C", 0.1, 0.03]
  ]
 },
 {
  "name": "SHT85",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr, T <0.03 °C/yr max",
  "power": [
   "600 uA while measuring"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT85.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C779800"
   ]
  ],
  "note": "Pluggable and filtered",
  "specs": [],
  "chip": "US$34.55",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 1.5, 0.25],
   ["°C", 0.1, 0.03]
  ]
 },
 {
  "name": "SHTC3",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [
   "430 uA while measuring",
   "Idle: 0.3 uA sleep",
   "1.62-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHTC3.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2880044"
   ]
  ],
  "note": "Small, low-power and cheaper than the SHT4x",
  "specs": [],
  "chip": "US$2.37",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25],
   ["°C", 0.2, 0.02]
  ]
 },
 {
  "name": "SHT20",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [
   "300 uA while measuring",
   "Idle: 0.15 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT20.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C53865"
   ]
  ],
  "note": "Older Sensirion part",
  "specs": [],
  "chip": "US$5.77",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 3, 0.25],
   ["°C", 0.3, 0.02]
  ]
 },
 {
  "name": "SHT21",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [
   "300 uA while measuring",
   "Idle: 0.15 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SHT21.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45324640"
   ]
  ],
  "note": "Older Sensirion part",
  "specs": [],
  "chip": "US$9.02",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25],
   ["°C", 0.3, 0.02]
  ]
 },
 {
  "name": "HDC2010",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH ±0.25 %/yr",
  "power": [
   "0.55 uA",
   "Idle: 50 nA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HDC2010.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C477922"
   ]
  ],
  "note": "Very low power TI part",
  "specs": [],
  "chip": "US$0.86",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25]
  ]
 },
 {
  "name": "HDC1080",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH ±0.25 %/yr",
  "power": [
   "1.3 uA average at 1 reading/s",
   "Idle: 100 nA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HDC1080.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C82227"
   ]
  ],
  "note": "Older TI part",
  "specs": [],
  "chip": "US$3.17",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25]
  ]
 },
 {
  "name": "ENS210",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH 0.25 %/yr, T 0.005 °C/yr",
  "power": [
   "6.6 uA at 1 reading/s",
   "Idle: 40 nA",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/e6a8c798836b1a6c7e18d8c40968af37.pdf?productCode=C2991202"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2991202"
   ]
  ],
  "note": "The temperature figure is unusually low",
  "specs": [],
  "chip": "US$1.66",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25],
   ["°C", null, 0.005]
  ]
 },
 {
  "name": "SI7021",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr",
  "power": [
   "150 uA while converting",
   "Idle: 60 nA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SI7021.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C132603"
   ]
  ],
  "note": "Older Silicon Labs part",
  "specs": [],
  "chip": "US$8.68",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.25]
  ]
 },
 {
  "name": "GXHT30C",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.25 %/yr, T <0.03 °C/yr",
  "power": [
   "600 uA while measuring",
   "2.0-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/GXHT30C.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2913569"
   ]
  ],
  "note": "Chinese equivalent of the SHT30",
  "specs": [],
  "chip": "US$0.95",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 3, 0.25],
   ["°C", 0.3, 0.03]
  ]
 },
 {
  "name": "MAX31889",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "0.015 °C after 1000 h at 70 °C",
  "power": [
   "68 uA while measuring",
   "Idle: 0.55 uA",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MAX31889.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7460595"
   ]
  ],
  "note": "Accelerated test, not comparable with the TI figures",
  "specs": [],
  "chip": "US$7.57",
  "board": "",
  "years": "1 years",
  "how": "oven test"
 },
 {
  "name": "TMP116",
  "type": "Temperature Only",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "±0.02 °C after 300 h at 150 °C",
  "power": [
   "135 uA while converting",
   "Idle: 1.25 uA standby, 0.25 uA shutdown",
   "1.9-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/TMP116AIDRVR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2691433"
   ]
  ],
  "note": "Shorter test than TMP117 and TMP119",
  "specs": [],
  "chip": "US$2.41",
  "board": "",
  "years": "10 years",
  "how": "oven test",
  "at": [
   ["°C", 0.1, 0, 0.02]
  ]
 },
 {
  "name": "TMP119",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "±0.03 °C after 1000 h at 150 °C",
  "power": [
   "3.5 uA average at 1 Hz",
   "Idle: 0.15 uA shutdown",
   "1.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/TMP119AIYBGR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22428347"
   ]
  ],
  "note": "",
  "specs": [],
  "chip": "US$3.91",
  "board": "NZ$18-39",
  "years": "35 years",
  "how": "oven test",
  "under": "TMP117",
  "at": [
   ["°C", 0.03, 0, 0.03]
  ]
 },
 {
  "name": "STS40",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "<0.03 °C/yr",
  "power": [
   "0.4 uA average at 1 Hz",
   "Idle: 80 nA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/STS40-CD1B.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3663556"
   ]
  ],
  "note": "",
  "specs": [],
  "chip": "US$0.70",
  "board": "",
  "years": "33 years",
  "how": "yearly figure",
  "under": "TMP117",
  "at": [
   ["°C", 0.2, 0.03]
  ]
 },
 {
  "name": "STS35",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Max <0.03 °C/yr",
  "power": [
   "2.15-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/STS35-DIS-B2.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7461886"
   ]
  ],
  "note": "",
  "specs": [],
  "chip": "US$2.48",
  "board": "",
  "years": "33 years",
  "how": "yearly figure",
  "under": "TMP117",
  "at": [
   ["°C", 0.1, 0.03]
  ],
  "basis": "maximum"
 },
 {
  "name": "TMP1075DR",
  "type": "Temperature Only",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "0.0625 °C after 500 h at 150 °C",
  "power": [
   "2.7 uA average",
   "Idle: 0.37 uA shutdown",
   "1.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/TMP1075DR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2878381"
   ]
  ],
  "note": "",
  "specs": [],
  "chip": "US$7.75",
  "board": "",
  "years": "17 years",
  "how": "oven test",
  "under": "TMP116",
  "at": [
   ["°C", 0.25, 0, 0.0625]
  ]
 },
 {
  "name": "SCD41",
  "type": "CO2",
  "priority": "1",
  "status": "Tested",
  "stability": 4,
  "maint": 1,
  "drift": "CO2 ±(5 ppm + 0.5 %)/yr after five years, with calibration",
  "power": [
   "15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)",
   "Idle: not specified",
   "2.4-5.5V. At 3.3V. 175 mA peak"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SCD4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659362"
   ]
  ],
  "note": "One-time FRC recommended. Photoacoustic (PAS) sensor",
  "specs": [
   "Range: 400-5000 ppm (SCD41) or 400-2000 ppm (SCD40)",
   "Accuracy 400-2000 ppm: SCD40 ±(50 ppm + 5 %); SCD41 ±(50 ppm + 2.5 %) to 1000 ppm, ±(50 ppm + 3 %) to 2000 ppm",
   "I2C Address: 0x62",
   "Technology: Photoacoustic Sensing (PAS)",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD4x",
  "chip": "",
  "board": "NZ$28-45; Qwiic NZ$45",
  "years": "18 years",
  "how": "yearly figure",
  "under": "SCD30",
  "at": [
   ["ppm", 62.5, 0, 97.5]
  ]
 },
 {
  "name": "SCD40",
  "type": "CO2",
  "priority": "1",
  "status": "Tested",
  "stability": 4,
  "maint": 1,
  "drift": "CO2 ±(5 ppm + 0.5 %)/yr after five years, with calibration",
  "power": [
   "15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)",
   "Idle: not specified",
   "2.4-5.5V. At 3.3V. 175 mA peak"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SCD4x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659421"
   ]
  ],
  "note": "One-time FRC recommended. Photoacoustic (PAS) sensor",
  "specs": [
   "Range: 400-5000 ppm (SCD41) or 400-2000 ppm (SCD40)",
   "Accuracy 400-2000 ppm: SCD40 ±(50 ppm + 5 %); SCD41 ±(50 ppm + 2.5 %) to 1000 ppm, ±(50 ppm + 3 %) to 2000 ppm",
   "I2C Address: 0x62",
   "Technology: Photoacoustic Sensing (PAS)",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD4x",
  "chip": "",
  "board": "NZ$28-45; Qwiic NZ$45",
  "years": "18 years",
  "how": "yearly figure",
  "under": "SCD30",
  "at": [
   ["ppm", 75, 0, 97.5]
  ]
 },
 {
  "name": "SCD43",
  "type": "CO2",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 1,
  "drift": "CO2 ±(5 ppm + 0.5 %)/yr after five years, with calibration",
  "power": [
   "15 mA (every 5s), 3.2 mA (low power), 0.45 mA (every 5 min), at 3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SCD43-D-R2.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C50182965"
   ]
  ],
  "note": "Tighter accuracy version of the SCD41",
  "specs": [],
  "chip": "US$17.84",
  "board": "",
  "years": "18 years",
  "how": "yearly figure",
  "under": "SCD30",
  "at": [
   ["ppm", 45, 0, 97.5]
  ]
 },
 {
  "name": "PASCO2V01",
  "type": "CO2",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 1,
  "drift": "1 %/yr of reading with ABOC on",
  "power": [
   "6.1 mA average at 3.3V, plus 0.8 mA on the 12V rail"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/PASCO2V01.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659366"
   ]
  ],
  "note": "Also needs a 12 V supply",
  "specs": [],
  "chip": "US$56.19",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "SCD30",
  "at": [
   ["ppm", 45, 5]
  ]
 },
 {
  "name": "SEN50",
  "type": "Particulate Matter",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM max 1.25 µg/m³/yr (1.25 % above 100)",
  "power": [
   "63 mA average, 80 mA max (after the first 60 s)",
   "Idle: 0.7 mA",
   "5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN5x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7000490"
   ]
  ],
  "note": "Particulates only; has a fan, which wears and needs cleaning room",
  "specs": [],
  "chip": "US$16.49",
  "board": "",
  "years": "8 years",
  "how": "yearly figure",
  "under": "SPS30",
  "at": [
   ["µg/m³", 5, 1.25]
  ],
  "basis": "maximum"
 },
 {
  "name": "BMP581",
  "type": "Pressure",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.1 hPa/yr; solder ±0.3",
  "power": [
   "1.3 uA at 1 Hz (low power mode)",
   "Idle: 0.55 uA deep standby, 1.0 uA standby"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP581.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5362283"
   ]
  ],
  "note": "Lowest drift we have found. Not protected against liquid. Set bmp5_model to BMP581",
  "specs": [],
  "info": "BMP581",
  "chip": "US$2.23",
  "board": "NZ$12-35; Qwiic NZ$21",
  "years": "20 years",
  "how": "yearly figure",
  "at": [
   ["hPa", 0.3, 0.1]
  ]
 },
 {
  "name": "BMP580",
  "type": "Pressure",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.1 hPa/yr; solder ±0.3",
  "power": [
   "1.3 uA at 1 Hz (low power mode)",
   "Idle: 0.55 uA deep standby, 1.0 uA standby"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/303124af4a2336172cdd9343ee718907.pdf?productCode=C22391138"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22391138"
   ]
  ],
  "note": "Same drift and solder figures as the BMP581. Its datasheet is marked confidential by Bosch. Set bmp5_model to BMP580",
  "specs": [],
  "info": "BMP580",
  "chip": "US$1.21",
  "board": "NZ$2-13; Qwiic NZ$27",
  "years": "20 years",
  "how": "yearly figure",
  "under": "BMP581",
  "cheaper": true,
  "at": [
   ["hPa", 0.3, 0.1]
  ]
 },
 {
  "name": "ICP-20100",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.1 hPa/yr; solder ±0.4",
  "power": [
   "Idle: 2.65 uA standby"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ICP-20100.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5343527"
   ]
  ],
  "note": "One distributor lists it as obsolete",
  "specs": [],
  "chip": "US$1.75",
  "board": "",
  "years": "20 years",
  "how": "yearly figure"
 },
 {
  "name": "SPA06-003",
  "type": "Pressure",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.1 hPa/12 months; solder ±0.3",
  "power": [
   "1.7 uA at 1 Hz",
   "Idle: 0.5 uA standby",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/f11af3d36680da63e45f00c5b1db2c97.pdf?productCode=C30589048"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C30589048"
   ]
  ],
  "note": "Maker's claim, no independent check",
  "specs": [],
  "chip": "US$0.74",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "BMP581",
  "at": [
   ["hPa", 0.3, 0.1]
  ]
 },
 {
  "name": "SPL07-003",
  "type": "Pressure",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.1 hPa/12 months",
  "power": [
   "1.7 uA at 1 Hz",
   "Idle: 0.5 uA standby",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/cb4314cb682909535c4899d9b8147bfb.pdf?productCode=C3253727"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3253727"
   ]
  ],
  "note": "Maker's claim, no independent check",
  "specs": [],
  "chip": "US$0.89",
  "board": "",
  "years": "20 years",
  "how": "yearly figure",
  "under": "BMP581",
  "at": [
   ["hPa", 0.3, 0.1]
  ]
 },
 {
  "name": "BMP585",
  "type": "Pressure",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 4,
  "maint": 1,
  "drift": "±0.15 hPa/yr (Bosch website: ±0.2)",
  "power": [
   "1.3 to 75 uA by oversampling",
   "Idle: 0.55 uA deep standby"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP585.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C18184976"
   ]
  ],
  "note": "Gel-filled, liquid resistant",
  "specs": [],
  "info": "BMP585",
  "chip": "US$3.61",
  "board": "",
  "years": "13 years",
  "how": "yearly figure",
  "under": "BMP581",
  "at": [
   ["hPa", 0.3, 0.15]
  ]
 },
 {
  "name": "LPS22HH",
  "type": "Pressure",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "±0.33 hPa/yr; solder ±0.5",
  "power": [
   "down to 4 uA",
   "Idle: 0.9 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LPS22HH.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2827824"
   ]
  ],
  "note": "Alternative pressure sensor from ST",
  "specs": [],
  "info": "LPS22HH",
  "chip": "US$5.20",
  "board": "",
  "years": "6 years",
  "how": "yearly figure",
  "under": "BMP388",
  "at": [
   ["hPa", 0.5, 0.33]
  ]
 },
 {
  "name": "BMP388",
  "type": "Pressure",
  "priority": "2",
  "status": "Supported, untested",
  "stability": 3,
  "maint": 1,
  "drift": "±0.33 hPa/12 months",
  "power": [
   "3.4 uA at 1 Hz",
   "Idle: 2 uA sleep",
   "1.65-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP388.pdf"
   ]
  ],
  "note": "One-time offset (optional). About twice the BMP390's rated drift.",
  "specs": [],
  "info": "BMP388",
  "chip": "",
  "board": "",
  "years": "6 years",
  "how": "yearly figure",
  "at": [
   ["hPa", 0.5, 0.33]
  ]
 },
 {
  "name": "SPL16-001",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "0.5 hPa/12 months",
  "power": [
   "60 uA high precision, 3 uA low power",
   "Idle: under 1 uA"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/94f2b8dc6513d996a8a4de7736f1f53f.pdf?productCode=C2684430"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2684430"
   ]
  ],
  "note": "Higher drift than the BMP58x parts",
  "specs": [],
  "chip": "US$3.65",
  "board": "",
  "years": "4 years",
  "how": "yearly figure"
 },
 {
  "name": "MS5611",
  "type": "Pressure",
  "priority": "None",
  "status": "Tested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa/yr",
  "power": [
   "0.9-12.5 uA at 1 reading/s (by oversampling)",
   "Idle: 0.02 uA",
   "1.8-3.6V. 1.4 mA peak"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MS5611.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C15639"
   ]
  ],
  "note": "The breakout board marked GY-63 is an MS5611. Drifts about six times more per year than the BMP390, by their datasheets.",
  "specs": [
   "Pressure Range: 10-1200 mbar",
   "Resolution: 0.012 mbar",
   "I2C Address: 0x76 or 0x77",
   "Calibration: Factory calibrated, no user action needed"
  ],
  "info": "MS5611",
  "alias": "GY-63",
  "chip": "US$6.19",
  "board": "NZ$7",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "VEML7700",
  "type": "Light",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "45 uA (100 ms refresh), 2 uA (power saving)",
   "Idle: 0.5 uA shutdown",
   "2.5-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/VEML7700-TR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C504893"
   ]
  ],
  "note": "Reported erratic above 70,000 lux",
  "specs": [],
  "chip": "US$1.08",
  "board": "",
  "estimated": true
 },
 {
  "name": "VEML6030",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "45 uA (100 ms refresh), 2 uA (power saving)",
   "Idle: 0.5 uA",
   "2.5-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/VEML6030.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C132182"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.78",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "VEML6035",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "170 uA at 1.8V",
   "Idle: 0.5 uA",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/VEML6035.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2655158"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$1.49",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "OPT3004",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "1.8 uA typical",
   "Idle: 0.3 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/OPT3004.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5220076"
   ]
  ],
  "note": "Close match to the human eye",
  "specs": [],
  "chip": "US$0.80",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "OPT4001",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "30 uA",
   "Idle: 2 uA",
   "1.6-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/OPT4001DTSR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17612395"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$1.99",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "OPT3001",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "1.8 uA typical"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/OPT3001DNPR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2876782"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$27.00",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "LTR-329ALS-01",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "250 uA",
   "Idle: 5 uA standby",
   "2.4-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LTR-329ALS.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C284894"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.55",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "LTR-303ALS-01",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "220 uA",
   "Idle: 5 uA standby",
   "2.4-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LTR-303ALS.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C364577"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.53",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "BH1750FVI",
  "type": "Light",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "120 uA",
   "Idle: 0.01 uA power-down"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/db8941b530fa436ba7aa948426c637fa.pdf?productCode=C78960"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C78960"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.93",
  "board": "",
  "estimated": true
 },
 {
  "name": "BH1730FVC",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "150 uA",
   "Idle: 0.85 uA power-down",
   "2.4-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/20704f70af984549825f3abdd369b5df.pdf?productCode=C79616"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C79616"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.60",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "APDS-9306-065",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "85 uA",
   "Idle: 2 uA standby",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/APDS-9306.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2649498"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$0.88",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "AS7341",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/0af5ea8b21cc43f69e9f9682d29cb100.pdf?productCode=C2649486"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2649486"
   ]
  ],
  "note": "11 spectral channels",
  "specs": [],
  "chip": "US$7.59",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "TSL25721FN",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22413983"
   ]
  ],
  "note": "Ambient light only; a cover or window over it changes the reading",
  "specs": [],
  "chip": "US$2.23",
  "board": "",
  "estimated": true,
  "under": "TSL2591"
 },
 {
  "name": "AS7331",
  "type": "UV",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5793699"
   ]
  ],
  "note": "Separate UVA, UVB and UVC channels",
  "specs": [],
  "chip": "US$4.91",
  "board": "",
  "estimated": true,
  "under": "LTR-390UV"
 },
 {
  "name": "ICS-43434",
  "type": "Noise",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "490 uA at 1.8V",
   "Idle: 12 uA sleep",
   "1.65-3.63V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ICS-43434.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5656610"
   ]
  ],
  "note": "I2S only. Reported obsolete or end of life by distributors",
  "specs": [],
  "chip": "US$4.25",
  "board": "",
  "estimated": true
 },
 {
  "name": "ICS-43432",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "1.0 mA",
   "1.62-3.63V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ICS-43432.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C574021"
   ]
  ],
  "note": "I2S only.",
  "specs": [],
  "chip": "US$9.52",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "SPH0645LM4H-B",
  "type": "Noise",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C255205"
   ]
  ],
  "note": "I2S only. Listed as obsolete",
  "specs": [],
  "chip": "US$0.04",
  "board": "",
  "estimated": true
 },
 {
  "name": "IM72D128",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "Idle: 1 uA with clock off"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/IM72D128.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5119248"
   ]
  ],
  "note": "Digital PDM output (ESP32 and ESP32-S3 read it, C3 and C6 do not), IP57. Needs signal processing to give decibels",
  "specs": [],
  "chip": "US$3.04",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "IM73D122",
  "type": "Noise",
  "priority": "2",
  "status": "Supported, untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "Idle: 1 uA with clock off"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/IM73D122.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5563886"
   ]
  ],
  "note": "Digital PDM microphone, IP57. ESP32 and ESP32-S3 only, and you set its pins: see Firmware Configuration",
  "specs": [],
  "chip": "US$2.57",
  "board": "",
  "estimated": true
 },
 {
  "name": "IM69D130V01",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "980 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/IM69D130.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C536262"
   ]
  ],
  "note": "PDM only.",
  "specs": [],
  "chip": "US$3.78",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "MMICT5838-00-012",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7230692"
   ]
  ],
  "note": "PDM only.",
  "specs": [],
  "chip": "US$7.48",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "MSM261S4030H0R",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "750 uA",
   "1.8-3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MSM261S4030H0.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2840615"
   ]
  ],
  "note": "I2S only.",
  "specs": [],
  "chip": "US$1.92",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "INA260AIPWR",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "±0.15 % after 1000 h at 150 °C",
  "power": [
   "310 uA",
   "Idle: 0.5 uA shutdown",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA260.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2155885"
   ]
  ],
  "note": "Built-in shunt",
  "specs": [],
  "chip": "US$6.98",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA228",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "640 uA",
   "Idle: 5 uA max shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA228AIDGSR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2887910"
   ]
  ],
  "note": "85 V, with energy counter",
  "specs": [],
  "chip": "US$5.71",
  "board": "NZ$10-24; Qwiic NZ$21-24",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA237",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "640 uA",
   "Idle: 5 uA max shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA237AIDGSR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2864837"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.87",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA236",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "300 uA",
   "Idle: 2.2 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA236AIDDFR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5443912"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.91",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA232",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "300 uA",
   "Idle: 2.2 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA232AIDDFR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5447660"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.16",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA234",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "300 uA",
   "Idle: 2.2 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA234AIYBJR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C4371066"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.61",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA230",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "330 uA",
   "Idle: 0.5 uA shutdown",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA230AIRGTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C882784"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.63",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA231",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "330 uA",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA231AIYFDR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2653841"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$1.42",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA745",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "±0.015 % shunt change after 1000 h at 150 °C",
  "power": [
   "640 uA",
   "Idle: 5 uA max shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA745.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C35213810"
   ]
  ],
  "note": "Built-in shunt",
  "specs": [],
  "chip": "US$1.63",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA3221",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "350 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA3221.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C181255"
   ]
  ],
  "note": "Three channels",
  "specs": [],
  "chip": "US$1.68",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "INA219",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Supported, untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "0.7 mA",
   "Idle: 6 uA",
   "3.0-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/INA219.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C138706"
   ]
  ],
  "note": "Same stability as INA226, lower precision. Budget option.",
  "specs": [
   "Bus Voltage: 0-26V",
   "Current Range: 0-3.2A (with 0.1 Ohm shunt)",
   "Resolution: 12-bit",
   "I2C Address: 0x40-0x4F (configurable)",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "INA219",
  "chip": "US$1.02",
  "board": "NZ$4-8",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "PAC1934T-I/JQ",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "585 uA at 1024 samples/s",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/PAC1934T.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C623960"
   ]
  ],
  "note": "Four channels",
  "specs": [],
  "chip": "US$3.07",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "PAC1954T-E/4MX",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "395 uA at 1024 samples/s",
   "Idle: 5 uA sleep",
   "2.7-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/PAC1954T.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3687526"
   ]
  ],
  "note": "Four channels",
  "specs": [],
  "chip": "US$4.74",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "LTC2945CUD#TRPBF",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "0.8 mA",
   "Idle: 20 uA in shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LTC2945.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C683678"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$11.88",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "ISL28022FRZ-T",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "0.7 mA",
   "Idle: 5 uA power-down",
   "3-5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ISL28022.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5741743"
   ]
  ],
  "note": "Power monitor; accuracy also depends on the shunt resistor you fit",
  "specs": [],
  "chip": "US$2.11",
  "board": "",
  "estimated": true,
  "under": "INA226"
 },
 {
  "name": "SEN55",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM ±1.25 µg/m³/yr; VOC and NOx: relative index only; temperature and humidity: no figure",
  "power": [
   "63 mA (6.8 mA gas and T/H only)",
   "Idle: 2.6 mA",
   "4.5-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN5x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7000491"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, VOC index, NOx index, temperature, humidity",
  "specs": [
   "T/H grade: Premium (+-0.2C, +-1.5%RH)"
  ],
  "info": "SEN55",
  "chip": "",
  "board": "NZ$65-80",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN65",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM ±1.25 µg/m³/yr; VOC and NOx: relative index only; temperature and humidity: no figure",
  "power": [
   "75 mA average, 100 mA max",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C52202591"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, VOC index, NOx index, temperature, humidity",
  "specs": [],
  "chip": "US$24.18",
  "board": "",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN54",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM ±1.25 µg/m³/yr; VOC: relative index only; temperature and humidity: no figure",
  "power": [
   "63 mA (6.5 mA gas and T/H only)",
   "Idle: 0.7 mA",
   "4.5-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN5x.pdf"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, VOC index, temperature, humidity",
  "specs": [
   "T/H grade: Standard (+-0.45C, +-4.5%RH)"
  ],
  "info": "SEN54",
  "chip": "",
  "board": "NZ$45-55",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN68",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM ±1.25 µg/m³/yr; formaldehyde ±5 ppb or ±5 %/yr; VOC and NOx: relative index only; temperature and humidity: no figure",
  "power": [
   "75 mA",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C55491211"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, formaldehyde, VOC index, NOx index, temperature, humidity",
  "specs": [
   "T/H grade: Premium"
  ],
  "info": "SEN68",
  "chip": "US$50.90",
  "board": "",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN66",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "PM ±1.25 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years; VOC and NOx: relative index only; temperature and humidity: no figure",
  "power": [
   "90 mA",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, CO2, VOC index, NOx index, temperature, humidity",
  "specs": [
   "T/H grade: Standard"
  ],
  "info": "SEN66",
  "chip": "",
  "board": "NZ$70-85",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN63C",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "PM ±1.25 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years; temperature and humidity: no figure",
  "power": [
   "75 mA average, 100 mA max",
   "Idle: 1.7 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C52088895"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, CO2, temperature, humidity",
  "specs": [],
  "chip": "US$26.35",
  "board": "",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "SEN62",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "PM ±1.25 µg/m³/yr; temperature and humidity: no figure",
  "power": [
   "75 mA average, 90 mA max",
   "Idle: 1.7 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54308787"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, temperature, humidity",
  "specs": [],
  "chip": "US$16.92",
  "board": "",
  "years": "8 years",
  "how": "yearly figure"
 },
 {
  "name": "FHT40-DD",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.3 %/yr",
  "power": [
   "0.4 uA average at 1 Hz",
   "Idle: 0.1 uA",
   "1.6-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/FHT40-DD.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C51901045"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$0.96",
  "board": "",
  "years": "16 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 1.8, 0.3]
  ]
 },
 {
  "name": "GXHTC3C",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.5 %/yr, T <0.02 °C/yr",
  "power": [
   "500 uA while measuring",
   "Idle: 0.2 uA sleep",
   "1.6-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/GXHTC3C.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2913568"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$0.74",
  "board": "",
  "years": "10 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 3, 0.5],
   ["°C", 0.3, 0.02]
  ]
 },
 {
  "name": "HTU21D",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH 0.5 %/yr, T 0.04 °C/yr",
  "power": [
   "450 uA while measuring",
   "Idle: 0.02 uA sleep"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HTU21D.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C83479"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$1.39",
  "board": "",
  "years": "10 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 2, 0.5],
   ["°C", 0.3, 0.04]
  ]
 },
 {
  "name": "HTS221",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH 0.5 %/yr, T 0.05 °C/yr",
  "power": [
   "2 uA at 1 Hz",
   "Idle: 0.5 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HTS221TR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C91142"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$5.32",
  "board": "",
  "years": "10 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 3.5, 0.5],
   ["°C", 0.5, 0.05]
  ]
 },
 {
  "name": "BME280",
  "type": "Temperature and Humidity",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "RH 0.5 %/yr, pressure ±1.0 hPa/yr",
  "power": [
   "3.6 uA at 1 Hz (pressure, humidity, temperature)",
   "Idle: 0.1 uA sleep",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BME280.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C92489"
   ]
  ],
  "note": "Also measures pressure",
  "specs": [],
  "chip": "US$11.70",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "AHT21B",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "RH <1 %/yr, T <0.04 °C/yr",
  "power": [
   "980 uA while measuring",
   "Idle: 250 nA sleep",
   "2.2-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/AHT21B.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012624"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$1.60",
  "board": "",
  "years": "5 years",
  "how": "yearly figure",
  "under": "AHT20",
  "at": [
   ["%RH", 3, 1],
   ["°C", 0.5, 0.04]
  ]
 },
 {
  "name": "AHT20",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Supported, untested",
  "stability": 3,
  "maint": 0,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [
   "23 uA",
   "Idle: 0.25 uA max",
   "2.0-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/AHT20.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2757850"
   ]
  ],
  "note": "Higher drift than the SHT4x",
  "specs": [
   "Temperature Accuracy: +-0.3C",
   "Humidity Accuracy: +-2% RH",
   "I2C Address: 0x38"
  ],
  "info": "AHT20",
  "chip": "US$0.79",
  "board": "",
  "years": "5 years",
  "how": "yearly figure",
  "at": [
   ["%RH", 2, 1],
   ["°C", 0.3, 0.1]
  ]
 },
 {
  "name": "AHT25",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [
   "980 uA while measuring",
   "Idle: 250 nA sleep",
   "2.2-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/AHT25.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012623"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$1.79",
  "board": "",
  "years": "5 years",
  "how": "yearly figure",
  "under": "AHT20",
  "at": [
   ["%RH", 2, 1],
   ["°C", 0.3, 0.1]
  ]
 },
 {
  "name": "CHT20MEMS",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [
   "980 uA while measuring",
   "Idle: 250 nA sleep",
   "2.2-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/CHT20MEMS.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C26159166"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$0.65",
  "board": "",
  "years": "5 years",
  "how": "yearly figure",
  "under": "AHT20",
  "at": [
   ["%RH", 2, 1],
   ["°C", 0.3, 0.1]
  ]
 },
 {
  "name": "GXHT40AD",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "RH <0.3 %/yr, T <0.03 °C/yr",
  "power": [
   "0.4 uA average",
   "Idle: 0.1 uA",
   "1.6-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/GXHT40AD.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C48887140"
   ]
  ],
  "note": "Humidity drift figure is higher than our picks",
  "specs": [],
  "chip": "US$0.83",
  "board": "",
  "years": "16 years",
  "how": "yearly figure",
  "under": "SHT31",
  "at": [
   ["%RH", 1.8, 0.3],
   ["°C", 0.2, 0.03]
  ]
 },
 {
  "name": "AHT30",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [],
  "links": [
   [
    "PDF",
    "/datasheets/AHT30.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45354925"
   ]
  ],
  "note": "Higher drift than our picks",
  "specs": [],
  "chip": "US$0.71",
  "board": "",
  "years": "5 years",
  "how": "yearly figure",
  "under": "AHT20",
  "at": [
   ["%RH", 2, 1],
   ["°C", 0.3, 0.1]
  ]
 },
 {
  "name": "CHT40MEMS",
  "type": "Temperature and Humidity",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54305346"
   ]
  ],
  "note": "No published drift figure",
  "specs": [],
  "info": "CHT40MEMS",
  "chip": "US$0.54",
  "board": "",
  "estimated": true
 },
 {
  "name": "CHT832x",
  "type": "Temperature and Humidity",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Budget capacitive part",
  "specs": [],
  "info": "CHT832x",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "DHT22 / AM2302",
  "type": "Temperature and Humidity",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "1-wire only. Poor accuracy and stability; proprietary 1-wire bus",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "AS6221",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "6 uA",
   "Idle: 0.1 uA standby",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/177cd024ab665be7cf849ea97edc9a55.pdf?productCode=C3663150"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3663150"
   ]
  ],
  "note": "Factory calibrated, NIST traceable",
  "specs": [],
  "info": "AS6221",
  "chip": "US$1.52",
  "board": "",
  "estimated": true
 },
 {
  "name": "ADT7420",
  "type": "Temperature Only",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "0.0073 °C in a 500 h stress test at 150 °C",
  "power": [
   "210 uA while converting",
   "Idle: 2 uA shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ADT7420UCPZ.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C89843"
   ]
  ],
  "note": "Temperature only",
  "specs": [],
  "chip": "US$10.30",
  "board": "",
  "years": "17 years",
  "how": "oven test",
  "under": "TMP116",
  "at": [
   ["°C", 0.2, 0, 0.0073]
  ]
 },
 {
  "name": "ADT7422",
  "type": "Temperature Only",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "0.0073 °C in a 500 h stress test at 150 °C",
  "power": [
   "210 uA while converting",
   "Idle: 2 uA shutdown",
   "2.7-3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ADT7422CCPZ.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C1021554"
   ]
  ],
  "note": "Temperature only",
  "specs": [],
  "chip": "US$7.89",
  "board": "",
  "years": "17 years",
  "how": "oven test",
  "under": "TMP116",
  "at": [
   ["°C", 0.1, 0, 0.0073]
  ]
 },
 {
  "name": "MCP9808",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "200 uA while converting",
   "Idle: 0.1 uA shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MCP9808-E.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C94847"
   ]
  ],
  "note": "Needs field calibration",
  "specs": [],
  "chip": "US$2.20",
  "board": "",
  "estimated": true
 },
 {
  "name": "TMP112",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Untested",
  "stability": 5,
  "maint": 0,
  "drift": "±0.0625 °C (DRL) or ±0.125 °C (DPW), accelerated life test",
  "power": [
   "3.2 uA average at 1 Hz",
   "Idle: 0.35 uA max shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/TMP112D2.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C41613864"
   ]
  ],
  "note": "Factory calibrated; no user calibration needed",
  "specs": [],
  "chip": "US$0.52",
  "board": "",
  "years": "35 years",
  "how": "oven test",
  "under": "TMP117",
  "at": [
   ["°C", 0.1, 0, 0.125]
  ]
 },
 {
  "name": "P3T1755",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "4.1 uA",
   "Idle: 0.2 uA shutdown",
   "1.4-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/P3T1755DP.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C20234291"
   ]
  ],
  "note": "Temperature only",
  "specs": [],
  "info": "P3T1755",
  "chip": "US$1.54",
  "board": "",
  "estimated": true
 },
 {
  "name": "MAX30205",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "600 uA while converting",
   "Idle: 1.65 uA shutdown",
   "2.7-3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MAX30205.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C476171"
   ]
  ],
  "note": "Designed for body temperature",
  "specs": [],
  "info": "MAX30205",
  "chip": "US$9.52",
  "board": "",
  "estimated": true
 },
 {
  "name": "STTS22H",
  "type": "Temperature Only",
  "priority": "None",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "2 uA at 1 Hz",
   "Idle: 0.5 uA power-down",
   "1.5-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/STTS22HTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2969838"
   ]
  ],
  "note": "Factory calibrated; no user calibration needed",
  "specs": [],
  "info": "STTS22H",
  "chip": "US$2.20",
  "board": "",
  "estimated": true
 },
 {
  "name": "Sunrise 006-0-0008",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Sold by CO2Meter at about US$59. Maker claims a life over 15 years (web figure)",
  "specs": [],
  "info": "Sunrise 006-0-0008",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "CM1107N",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 2,
  "drift": "Not found",
  "power": [
   "under 50 mA",
   "4.5-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/cm1107n.pdf"
   ],
   [
    "Datasheet",
    "https://endrich.com/Datenblätter/Sensoren/Gassensoren/CM1107N.pdf"
   ]
  ],
  "note": "Dual-beam NDIR, self-correction off by default. Datasheet claims a life of 10 years or more",
  "specs": [],
  "info": "CM1107N",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "STCC4",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 3,
  "drift": "Not found",
  "power": [
   "950 uA continuous, 100 uA average",
   "Idle: 1 uA sleep"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/stcc4.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C49191471"
   ]
  ],
  "note": "Accuracy only ±(100 ppm + 10%). Relies on automatic self-calibration; datasheet life 10 years",
  "specs": [],
  "chip": "US$11.31",
  "board": "",
  "estimated": true
 },
 {
  "name": "T6793",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 2,
  "drift": "Not found",
  "power": [
   "20 mA average, 155 mA peak"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/T6793.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C6278728"
   ]
  ],
  "note": "Factory calibrated; the maker describes recalibrating it after installation",
  "specs": [],
  "info": "T6793",
  "chip": "US$46.81",
  "board": "",
  "estimated": true
 },
 {
  "name": "MH-Z19B",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 3,
  "drift": "Not found",
  "power": [
   "under 20 mA average, 150 mA peak",
   "4.5-5.5V"
  ],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C242514"
   ]
  ],
  "note": "Automatic correction",
  "specs": [],
  "chip": "US$29.55",
  "board": "",
  "estimated": true
 },
 {
  "name": "S88",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "PDF",
    "/datasheets/s88.pdf"
   ]
  ],
  "note": "Relies on automatic correction. About US$123 at DigiKey",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "ACD1200",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 2,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45354800"
   ]
  ],
  "note": "No published drift figure",
  "specs": [],
  "info": "ACD1200",
  "chip": "US$9.65",
  "board": "",
  "estimated": true
 },
 {
  "name": "CM1106-C",
  "type": "CO2",
  "priority": "None",
  "status": "Tested",
  "stability": 1,
  "maint": 3,
  "drift": "Not found",
  "power": [
   "Under 45 mA",
   "Idle: not specified",
   "4.5-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/CM1106-C.pdf"
   ]
  ],
  "note": "Single-channel NDIR with ABC. Not recommended for 24/7 indoor spaces where fresh air exposure cannot be guaranteed.",
  "specs": [
   "Range: 400-5000 ppm",
   "Accuracy: +-(50 ppm + 5% of reading)",
   "I2C Address: 0x31",
   "Technology: Single-Channel NDIR",
   "Calibration: 15 days ABC cycle"
  ],
  "info": "CM1106-C",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "C8 CO2 sensor (AliExpress)",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 2,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing photos",
    "/datasheets/Aliexpress%20C8%20CO2%20Sensor.pdf"
   ]
  ],
  "note": "Unbranded module",
  "specs": [],
  "info": "C8 CO2 sensor (AliExpress)",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "K30",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "UART only. Single-channel NDIR that depends on automatic correction",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "GMT/GMP (Vaisala)",
  "type": "CO2",
  "priority": "None",
  "status": "Untested",
  "stability": 5,
  "maint": 2,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Reference instrument, US$600 to 1,500",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "BMV080",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17389571"
   ]
  ],
  "note": "No fan, very small",
  "specs": [],
  "info": "BMV080",
  "chip": "US$15.19",
  "board": "",
  "estimated": true
 },
 {
  "name": "SN-GCJA5",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Listed as obsolete",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "PMSA003I",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "PDF",
    "/datasheets/PMSA003.pdf"
   ]
  ],
  "note": "About US$40 as a breakout board. Optics can foul",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "PMS7003M",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "PDF",
    "/datasheets/PMS7003.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C89094"
   ]
  ],
  "note": "Optics can foul; same type as the PMS5003",
  "specs": [],
  "chip": "US$15.12",
  "board": "",
  "estimated": true
 },
 {
  "name": "PMS5003",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Tested",
  "stability": 2,
  "maint": 3,
  "drift": "Drifted in a 320-day field study",
  "power": [
   "Up to 100 mA",
   "Idle: Up to 200 uA",
   "4.5-5.5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/PMS5003.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C91431"
   ]
  ],
  "note": "Drifts due to optical fouling. Requires periodic cleaning. Lifespan limited by internal fan. Use SPS30 instead.",
  "specs": [
   "Measurements: PM1.0, PM2.5, PM10 (ug/m3)",
   "Interface: UART (9600 baud)"
  ],
  "info": "PMS5003",
  "chip": "US$16.23",
  "board": "",
  "estimated": true
 },
 {
  "name": "SDS011",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 3,
  "drift": "Not found",
  "power": [
   "70 mA",
   "Idle: Under 4 mA",
   "5V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SDS011.pdf"
   ]
  ],
  "note": "Same drift and cleaning issues as PMS5003.",
  "specs": [],
  "info": "SDS011",
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "HPMA115S0-HLO",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "under 80 mA",
   "Idle: under 20 mA standby"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HPMA115.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2992355"
   ]
  ],
  "note": "No published drift figure",
  "specs": [],
  "info": "HPMA115S0-HLO",
  "chip": "US$16.40",
  "board": "",
  "estimated": true
 },
 {
  "name": "BAM 1020 (Met One)",
  "type": "Particulate Matter",
  "priority": "None",
  "status": "Untested",
  "stability": 5,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Regulatory reference instrument, US$20,000 or more",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "BMP384",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±0.7 hPa/12 months",
  "power": [
   "3.4 uA at 1 Hz",
   "Idle: 2 uA sleep",
   "1.65-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP384.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5577555"
   ]
  ],
  "note": "Gel-filled",
  "specs": [],
  "chip": "US$2.53",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "MS560702BA03-50",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa/yr",
  "power": [
   "Idle: 0.02 uA standby",
   "1.8-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MS560702BA03.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C97627"
   ]
  ],
  "note": "Drifts several times more per year than our picks",
  "specs": [],
  "chip": "US$4.19",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "MS563702BA03-50",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa/yr",
  "power": [
   "Idle: 0.01 uA standby",
   "1.5-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MS563702BA03.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3033010"
   ]
  ],
  "note": "Drifts several times more per year than our picks",
  "specs": [],
  "chip": "US$6.84",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "LPS28DF",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa/yr",
  "power": [
   "down to 1.7 uA",
   "Idle: 0.9 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LPS28DFWTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3263277"
   ]
  ],
  "note": "Water resistant",
  "specs": [],
  "chip": "US$4.75",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "LPS27HH",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "1 hPa/yr; solder ±0.5",
  "power": [
   "down to 4 uA",
   "Idle: 0.9 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LPS27HHWTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3010792"
   ]
  ],
  "note": "Water resistant",
  "specs": [],
  "chip": "US$5.27",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "LPS33",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa",
  "power": [
   "down to 3 uA",
   "Idle: 1 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LPS33WTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3210737"
   ]
  ],
  "note": "Water resistant",
  "specs": [],
  "chip": "US$2.39",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "ICP-10111",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa/yr; solder ±1.5",
  "power": [
   "210 uA while measuring",
   "Idle: 1 uA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ICP-10111.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5772344"
   ]
  ],
  "note": "Drifts several times more per year than our picks",
  "specs": [],
  "chip": "US$1.38",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "DPS368",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1 hPa",
  "power": [],
  "links": [],
  "note": "Drifts several times more per year than our picks",
  "specs": [],
  "chip": "",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "HP203B",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1.5 hPa after 1 year",
  "power": [
   "1.3 mA peak",
   "Idle: under 0.1 uA",
   "1.8-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/HP203B.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C138665"
   ]
  ],
  "note": "Drifts several times more per year than our picks",
  "specs": [],
  "chip": "US$1.26",
  "board": "",
  "years": "1 years",
  "how": "yearly figure"
 },
 {
  "name": "MS583730BA01-50",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 1,
  "drift": "±30 hPa/yr",
  "power": [
   "1.5-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/MS583730BA01.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2887941"
   ]
  ],
  "note": "Depth sensor; drifts far more than any air pressure pick",
  "specs": [],
  "chip": "US$9.38",
  "board": "",
  "years": "under 1 year",
  "how": "yearly figure"
 },
 {
  "name": "LPS25HB",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "Not found",
  "power": [
   "4.5 uA",
   "Idle: 0.5 uA power-down",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/LPS25HBTR.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C87898"
   ]
  ],
  "note": "Maker advises a one-point calibration after soldering",
  "specs": [],
  "info": "LPS25HB",
  "chip": "US$4.63",
  "board": "",
  "estimated": true
 },
 {
  "name": "ILPS28QS",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5267414"
   ]
  ],
  "note": "No published drift figure",
  "specs": [],
  "info": "ILPS28QS",
  "chip": "US$7.09",
  "board": "",
  "estimated": true
 },
 {
  "name": "MPL3115A2R1",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54429"
   ]
  ],
  "note": "No published drift figure. Listed as discontinued by NXP",
  "specs": [],
  "info": "MPL3115A2R1",
  "chip": "US$6.27",
  "board": "",
  "estimated": true
 },
 {
  "name": "HSPPAD132A",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C351181"
   ]
  ],
  "note": "No published drift figure",
  "specs": [],
  "info": "HSPPAD132A",
  "chip": "US$12.04",
  "board": "",
  "estimated": true
 },
 {
  "name": "ICP-10125",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2938820"
   ]
  ],
  "note": "Waterproof",
  "specs": [],
  "info": "ICP-10125",
  "chip": "US$6.38",
  "board": "",
  "estimated": true
 },
 {
  "name": "BMP280",
  "type": "Pressure",
  "priority": "None",
  "status": "Supported, untested",
  "stability": 2,
  "maint": 1,
  "drift": "±1.0 hPa/yr",
  "power": [
   "2.8 uA at 1 reading/s",
   "Idle: 0.1 uA",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BMP280.pdf"
   ]
  ],
  "note": "High solder drift risk. Needs one-time offset calibration. Use the BMP390 instead.",
  "specs": [
   "Pressure Accuracy: +-1.0 hPa",
   "I2C Address: 0x76 or 0x77"
  ],
  "info": "BMP280",
  "chip": "",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "BMP180",
  "type": "Pressure",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 1,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Old part with temperature-related drift",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "VEML6075",
  "type": "UV",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "480 uA",
   "Idle: 0.8 uA shutdown"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/VEML6075.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C75329"
   ]
  ],
  "note": "Discontinued. Obsolete",
  "specs": [],
  "chip": "US$3.41",
  "board": "",
  "estimated": true
 },
 {
  "name": "SI1145",
  "type": "UV",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 0,
  "drift": "Estimates UV from visible/IR",
  "power": [
   "4.3 mA while measuring",
   "Idle: under 0.5 uA standby",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SI1145.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3678548"
   ]
  ],
  "note": "Estimates UV from visible and infrared light; not a UV sensor",
  "specs": [],
  "chip": "US$6.60",
  "board": "",
  "estimated": true
 },
 {
  "name": "GUVA-S12SD",
  "type": "UV",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "PDF",
    "/datasheets/GUVA-S12SD.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7200747"
   ]
  ],
  "note": "Analogue output, needs an extra converter",
  "specs": [],
  "chip": "US$14.63",
  "board": "",
  "estimated": true,
  "under": "LTR-390UV"
 },
 {
  "name": "ML8511",
  "type": "UV",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "analogue only. Analogue output; degrades in sunlight",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "I2C decibel meter module",
  "type": "Noise",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Ready-made dB(A) module, about US$30 to 50",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "MAX9814",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": 3,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "analogue only. Analogue microphone amplifier",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true,
  "under": "IM73D122"
 },
 {
  "name": "ACS712",
  "type": "Power Monitoring",
  "priority": "None",
  "status": "Untested",
  "stability": 1,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "analogue only. Analogue Hall sensor, noisy, needs offset calibration",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "SGP41",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Supported, untested",
  "stability": 2,
  "maint": 0,
  "drift": "Relative index only",
  "power": [
   "3.0 mA",
   "Idle: 34 uA",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SGP41.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659325"
   ]
  ],
  "note": "Provides relative index only, not absolute measurements. Relies on algorithmic compensation. Useful for detecting sudden changes but not reliable for long-term absolute readings.",
  "specs": [
   "VOC Index: 0-500 (relative scale)",
   "NOx Index: 0-500 (relative scale)",
   "I2C Address: 0x59",
   "Calibration: 12 hours conditioning"
  ],
  "info": "SGP41",
  "chip": "US$7.16",
  "board": "",
  "estimated": true
 },
 {
  "name": "SGP40",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Relative index only",
  "power": [
   "2.6 mA",
   "Idle: 34 uA",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SGP40.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2874215"
   ]
  ],
  "note": "Same as SGP41 but without NOx.",
  "specs": [],
  "info": "SGP40",
  "chip": "US$7.49",
  "board": "",
  "estimated": true
 },
 {
  "name": "BME690",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Pressure ±1 hPa/yr; gas-score drift 0.012 F1/yr",
  "power": [
   "3.1 uA at 1 Hz (pressure and temperature)",
   "Idle: 0.11 uA sleep",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BME690.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C42431867"
   ]
  ],
  "note": "Gas readings are relative scores, not concentrations",
  "specs": [],
  "chip": "US$9.92",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "BME688",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Pressure ±1.0 hPa/yr; gas-score drift 0.012 F1/yr",
  "power": [
   "3.1 uA at 1 Hz (pressure and temperature)",
   "Idle: 0.15 uA sleep",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BME688.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3664478"
   ]
  ],
  "note": "Gas readings are relative scores, not concentrations",
  "specs": [],
  "chip": "US$11.50",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "BME680",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Tested",
  "stability": 2,
  "maint": 0,
  "drift": "Pressure ±1.0 hPa/yr, RH 0.5 %/yr",
  "power": [
   "3.7 uA at 1 reading/s without gas. With gas: 0.09 mA (every 300s), 0.9 mA (every 3s), 12 mA (every 1s)",
   "Idle: 0.15 uA",
   "1.71-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/BME680.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C125972"
   ]
  ],
  "note": "VOC requires 48h burn-in and BSEC library. T/H/P sensors are low priority compared to dedicated sensors.",
  "specs": [
   "Gas Resistance: kOhm (for VOC indication)",
   "Also measures: Temp (+-0.5C), Humidity (+-3% RH), Pressure (+-0.6 hPa)",
   "I2C Address: 0x76 or 0x77",
   "Calibration: 48 hours BSEC burn-in"
  ],
  "info": "BME680",
  "chip": "US$10.87",
  "board": "",
  "years": "2 years",
  "how": "yearly figure"
 },
 {
  "name": "ENS160-BGLM",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "79 mA peak",
   "Idle: 10 uA deep sleep",
   "1.71-1.98V"
  ],
  "links": [
   [
    "PDF",
    "https://datasheet.lcsc.com/datasheet/pdf/224de4e9a3b1b77f60b348b1fd21ce47.pdf?productCode=C3659288"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659288"
   ]
  ],
  "note": "Relative gas readings, not concentrations; needs a warm-up and ongoing baseline correction",
  "specs": [],
  "chip": "US$5.40",
  "board": "",
  "estimated": true
 },
 {
  "name": "ENS161",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C20416840"
   ]
  ],
  "note": "Relative gas readings, not concentrations; needs a warm-up and ongoing baseline correction",
  "specs": [],
  "chip": "US$0.50",
  "board": "",
  "estimated": true
 },
 {
  "name": "AGS10",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "28 mA"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/AGS10.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012632"
   ]
  ],
  "note": "Relative gas readings, not concentrations; needs a warm-up and ongoing baseline correction",
  "specs": [],
  "chip": "US$1.62",
  "board": "",
  "estimated": true
 },
 {
  "name": "ZMOD4410AI1R",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [
   "Idle: 450 nA sleep",
   "1.7-3.6V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/ZMOD4410.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5342493"
   ]
  ],
  "note": "Relative gas readings, not concentrations; needs a warm-up and ongoing baseline correction",
  "specs": [],
  "chip": "US$12.39",
  "board": "",
  "estimated": true
 },
 {
  "name": "SFA40",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 2,
  "maint": 0,
  "drift": "Not found",
  "power": [],
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54863645"
   ]
  ],
  "note": "Formaldehyde",
  "specs": [],
  "chip": "US$23.34",
  "board": "",
  "estimated": true
 },
 {
  "name": "Gravity gas probes (NO2, CO, O3)",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Probes wear out in about 2 years",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "Electrochemical HCHO modules",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Probes wear out in about 2 years",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "Electrochemical SO2 modules",
  "type": "VOC and Gas",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 3,
  "drift": "Not found",
  "power": [],
  "links": [],
  "note": "Probes wear out in about 2 years and need calibration",
  "specs": [],
  "chip": "",
  "board": "",
  "estimated": true
 },
 {
  "name": "SEN69C",
  "type": "Multi-Sensor Modules",
  "priority": "None",
  "status": "Untested",
  "stability": 3,
  "maint": 1,
  "drift": "PM ±1.25 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years; formaldehyde ±5 ppb or ±5 %/yr; VOC and NOx: relative index only; temperature and humidity: no figure",
  "power": [
   "75 mA average, 100 mA max",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C55491212"
   ]
  ],
  "note": "Senses PM1, PM2.5, PM4, PM10, CO2, formaldehyde, VOC index, NOx index, temperature, humidity",
  "specs": [],
  "chip": "US$62.47",
  "board": "",
  "years": "8 years",
  "how": "yearly figure"
 }
]
