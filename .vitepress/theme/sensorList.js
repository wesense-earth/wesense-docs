// Every sensor, one entry each. Both sensor pages are drawn from this list.
export default [
 {
  "name": "TMP117",
  "type": "Temperature Only",
  "priority": "0",
  "status": "Tested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "±0.03 °C after 1000 h at 150 °C",
  "power": [
   "135 uA (3.5 uA average at 1 reading/s)",
   "Idle: 0.15 uA",
   "1.8-5.5V"
  ],
  "price": "NZ$20-26",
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
  "note": "Temperature only; pair it with a humidity sensor",
  "specs": [
   "Temperature Accuracy: +-0.1C (from -20C to +50C)",
   "Temperature Range: -55C to +150C",
   "Resolution: 0.0078C (16-bit)",
   "I2C Address: 0x48 (default), configurable",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "TMP117"
 },
 {
  "name": "SHT45",
  "type": "Temperature and Humidity",
  "priority": "1",
  "status": "Tested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "RH <0.2 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "price": "NZ$11-22",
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
  "note": "Filtered version (AD1F) recommended",
  "specs": [
   "Temperature Accuracy: +-0.1C typical",
   "Humidity Accuracy: +-1.0% RH typical",
   "I2C Address: 0x44 (fixed)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT45"
 },
 {
  "name": "SCD30",
  "type": "CO2",
  "priority": "1",
  "status": "Tested",
  "stability": 5,
  "maint": "Excellent (1.5)",
  "drift": "±50 ppm over lifetime with calibration",
  "power": [
   "19 mA average (1 reading/2s), 75 mA peak",
   "Idle: not specified",
   "3.3-5.5V"
  ],
  "price": "NZ$15-20",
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
   "Range: 400-40000 ppm",
   "Accuracy: +-(30 ppm + 3% of reading)",
   "I2C Address: 0x61",
   "Technology: Dual-Channel NDIR",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD30"
 },
 {
  "name": "SPS30",
  "type": "Particulate Matter",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "Max ±1.25 µg/m³/yr (±1.25 % above 100)",
  "power": [
   "55 mA, 80 mA while the fan starts",
   "Idle: 38 uA sleep, 330 uA idle",
   "4.5-5.5V. Needs 8-30s to start; longer in clean air"
  ],
  "price": "NZ$43",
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
  "note": "Dust, smoke and pollen. The fan cleans itself weekly",
  "specs": [
   "Measurements: PM1.0, PM2.5, PM4, PM10 (ug/m3)",
   "Accuracy: +-10%",
   "Interface: I2C or UART",
   "I2C Address: 0x69",
   "Lifetime: 10+ years",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "SPS30"
 },
 {
  "name": "INA226",
  "type": "Power Monitoring",
  "priority": "1",
  "status": "Untested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "Not found",
  "power": [
   "330 uA",
   "Idle: 0.5 uA",
   "2.7-5.5V"
  ],
  "price": "NZ$4-10",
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
  "note": "",
  "specs": [
   "Bus Voltage: 0-36V",
   "Resolution: 16-bit ADC",
   "I2C Address: 0x40-0x4F (configurable)",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "INA226"
 },
 {
  "name": "BMP390",
  "type": "Pressure",
  "priority": "1",
  "status": "Tested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "±0.16 hPa/12 months; solder up to 0.8",
  "power": [
   "3.2-46 uA at 1 reading/s (by oversampling)",
   "Idle: 1.4 uA",
   "1.65-3.6V"
  ],
  "price": "NZ$5-12",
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
  "info": "BMP390"
 },
 {
  "name": "TSL2591",
  "type": "Light",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "Not found",
  "power": [
   "275 uA",
   "Idle: 2.3 uA",
   "2.7-3.6V"
  ],
  "price": "NZ$4-8",
  "links": [
   [
    "PDF",
    "/datasheets/TSL2591.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C176812"
   ]
  ],
  "note": "",
  "specs": [
   "Range: 188 uLux to 88,000 Lux",
   "Channels: Visible + IR (separate)",
   "I2C Address: 0x29",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "TSL2591"
 },
 {
  "name": "LTR-390UV",
  "type": "UV",
  "priority": "1",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "Not found",
  "power": [
   "110 uA",
   "Idle: 1 uA",
   "1.7-3.6V. At 2.8V"
  ],
  "price": "NZ$12",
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
  "note": "",
  "specs": [
   "UV Resolution: 13-bit",
   "ALS Resolution: 20-bit",
   "I2C Address: 0x53",
   "Calibration: Factory calibrated, no maintenance"
  ],
  "info": "LTR-390UV"
 },
 {
  "name": "INMP441",
  "type": "Noise",
  "priority": "1",
  "status": "Untested",
  "stability": 3,
  "maint": "High (4)*",
  "drift": "Not found",
  "power": [
   "2.2 mA",
   "Idle: 4.5 uA",
   "1.62-3.63V. At 3.3V"
  ],
  "price": "NZ$2-6",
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
  "note": "I2S only. Needs signal processing to give decibels",
  "specs": [
   "SNR: 61dB",
   "Sensitivity: -26dBFS",
   "Interface: I2S"
  ],
  "info": "INMP441"
 },
 {
  "name": "SHT41",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Tested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "RH <0.2 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "price": "NZ$4-8",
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
  "note": "Same stability as SHT45, just lower accuracy. Budget option.",
  "specs": [
   "Temperature Accuracy: +-0.2C typical",
   "Humidity Accuracy: +-1.8% RH typical, +-2.5% maximum (mid-range)",
   "I2C Address: 0x44 (fixed)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT41"
 },
 {
  "name": "SHT43",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Supported, untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.2 %/yr, T <0.01 °C/yr",
  "power": [],
  "price": "US$8.42",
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
  "specs": []
 },
 {
  "name": "HDC3022",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr",
  "power": [],
  "price": "US$5.87",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17434731"
   ]
  ],
  "note": "Filter cover. Can correct RH offset with its heater",
  "specs": []
 },
 {
  "name": "HDC3020",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH ±0.19 or ±0.25 %/yr by variant, T ±0.03 °C/yr",
  "power": [],
  "price": "US$1.93",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7472806"
   ]
  ],
  "note": "Can correct RH offset with its heater",
  "specs": []
 },
 {
  "name": "SHT40",
  "type": "Temperature and Humidity",
  "priority": "2",
  "status": "Tested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "RH <0.25 %/yr, T <0.03 °C/yr",
  "power": [
   "320 uA (2.2 uA average at 1 reading/s)",
   "Idle: 0.08 uA",
   "1.08-3.6V. Heater off. The heater draws up to 100 mA"
  ],
  "price": "US$3-8",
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
  "note": "Same stability and typical accuracy as SHT41, with a wider worst-case humidity error.",
  "specs": [
   "Temperature Accuracy: +-0.2C typical",
   "Humidity Accuracy: +-1.8% RH typical, +-3.5% maximum (mid-range)",
   "I2C Address: 0x44 (most parts)",
   "Calibration: Factory calibrated, immediate use"
  ],
  "info": "SHT40"
 },
 {
  "name": "SHT31",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": 4,
  "maint": "Excellent (1)",
  "drift": "RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max",
  "power": [],
  "price": "US$4.59",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C80862"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SHT35",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.25 %/yr (max <0.5), T <0.03 °C/yr max",
  "power": [],
  "price": "US$9.93",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2832040"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SHT85",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.25 %/yr, T <0.03 °C/yr max",
  "power": [],
  "price": "US$34.55",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C779800"
   ]
  ],
  "note": "Pluggable and filtered",
  "specs": []
 },
 {
  "name": "SHTC3",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [],
  "price": "US$2.37",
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
  "note": "",
  "specs": []
 },
 {
  "name": "SHT20",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [],
  "price": "US$5.77",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C53865"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SHT21",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.25 %/yr, T <0.02 °C/yr",
  "power": [],
  "price": "US$9.02",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45324640"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "HDC2010",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH ±0.25 %/yr",
  "power": [],
  "price": "US$0.86",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C477922"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "HDC1080",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH ±0.25 %/yr",
  "power": [],
  "price": "US$3.17",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C82227"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "ENS210",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH 0.25 %/yr, T 0.005 °C/yr",
  "power": [],
  "price": "US$1.65",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2991202"
   ]
  ],
  "note": "The temperature figure is unusually low",
  "specs": []
 },
 {
  "name": "SI7021",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": 3,
  "maint": "Good (2.5)",
  "drift": "RH <0.25 %/yr",
  "power": [],
  "price": "US$8.68",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C132603"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "GXHT30C",
  "type": "Temperature and Humidity",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.25 %/yr, T <0.03 °C/yr",
  "power": [],
  "price": "US$0.95",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2913569"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "MAX31889",
  "type": "Temperature Only",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "0.015 °C after 1000 h at 70 °C",
  "power": [],
  "price": "US$7.57",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7460595"
   ]
  ],
  "note": "Accelerated test, not comparable with the TI figures",
  "specs": []
 },
 {
  "name": "TMP116",
  "type": "Temperature Only",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.02 °C after 300 h at 150 °C",
  "power": [],
  "price": "US$2.41",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2691433"
   ]
  ],
  "note": "Shorter test than TMP117 and TMP119",
  "specs": []
 },
 {
  "name": "TMP119",
  "type": "Temperature Only",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.03 °C after 1000 h at 150 °C",
  "power": [],
  "price": "US$3.88",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22428347"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "STS40",
  "type": "Temperature Only",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "<0.03 °C/yr",
  "power": [],
  "price": "US$0.70",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3663556"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "STS35",
  "type": "Temperature Only",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Max <0.03 °C/yr",
  "power": [],
  "price": "US$2.48",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7461886"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "TMP1075DR",
  "type": "Temperature Only",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "0.0625 °C after 500 h at 150 °C",
  "power": [],
  "price": "US$7.75",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2878381"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SCD41",
  "type": "CO2",
  "priority": "2",
  "status": "Tested",
  "stability": 4,
  "maint": "Very Good (1.5)",
  "drift": "±(5 ppm + 0.5 %)/yr with ASC",
  "power": [
   "15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)",
   "Idle: not specified",
   "2.4-5.5V. At 3.3V. 175 mA peak"
  ],
  "price": "NZ$20-53",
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
  "note": "One-time FRC recommended. PAS technology, slightly less stable than SCD30's dual-channel NDIR.",
  "specs": [
   "Range: 400-5000 ppm (SCD41) or 400-2000 ppm (SCD40)",
   "Accuracy: +-(40 ppm + 5% of reading)",
   "I2C Address: 0x62",
   "Technology: Photoacoustic Sensing (PAS)",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD4x"
 },
 {
  "name": "SCD40",
  "type": "CO2",
  "priority": "2",
  "status": "Tested",
  "stability": 4,
  "maint": "Very Good (1.5)",
  "drift": "±(5 ppm + 0.5 %) extra after five years with ASC",
  "power": [
   "15 mA (every 5s), 3.2 mA (every 30s), 0.45 mA (every 5 min, SCD41 only)",
   "Idle: not specified",
   "2.4-5.5V. At 3.3V. 175 mA peak"
  ],
  "price": "NZ$20-53",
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
  "note": "One-time FRC recommended. PAS technology, slightly less stable than SCD30's dual-channel NDIR.",
  "specs": [
   "Range: 400-5000 ppm (SCD41) or 400-2000 ppm (SCD40)",
   "Accuracy: +-(40 ppm + 5% of reading)",
   "I2C Address: 0x62",
   "Technology: Photoacoustic Sensing (PAS)",
   "Calibration: 7 days ASC; one-time FRC recommended at install"
  ],
  "info": "SCD4x"
 },
 {
  "name": "SCD43",
  "type": "CO2",
  "priority": "Other",
  "status": "Supported, untested",
  "stability": null,
  "maint": null,
  "drift": "±(5 ppm + 0.5 %)/yr",
  "power": [],
  "price": "US$17.84",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C50182965"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "PASCO2V01",
  "type": "CO2",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "1 %/yr of reading with ABOC on",
  "power": [],
  "price": "US$56.19",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659366"
   ]
  ],
  "note": "Also needs a 12 V supply",
  "specs": []
 },
 {
  "name": "SEN50",
  "type": "Particulate Matter",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Max 1.25 µg/m³/yr (1.25 % above 100)",
  "power": [],
  "price": "US$16.49",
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
  "note": "",
  "specs": []
 },
 {
  "name": "BMP581",
  "type": "Pressure",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.1 hPa/yr; solder ±0.3",
  "power": [],
  "price": "US$2.21",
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
  "note": "Not protected against liquid. The WeSense firmware does not read it yet",
  "specs": [],
  "info": "BMP581"
 },
 {
  "name": "BMP580",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.1 hPa/yr",
  "power": [],
  "price": "US$1.21",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22391138"
   ]
  ],
  "note": "No public datasheet; figure from Bosch's website. The WeSense firmware does not read it yet",
  "specs": [],
  "info": "BMP580"
 },
 {
  "name": "ICP-20100",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.1 hPa/yr",
  "power": [],
  "price": "US$1.75",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5343527"
   ]
  ],
  "note": "One distributor lists it as obsolete",
  "specs": []
 },
 {
  "name": "SPA06-003",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.1 hPa/12 months; solder ±0.3",
  "power": [],
  "price": "US$0.74",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C30589048"
   ]
  ],
  "note": "Maker's claim, no independent check",
  "specs": []
 },
 {
  "name": "SPL07-003",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.1 hPa/12 months",
  "power": [],
  "price": "US$0.88",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3253727"
   ]
  ],
  "note": "Maker's claim, no independent check",
  "specs": []
 },
 {
  "name": "BMP585",
  "type": "Pressure",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.15 hPa/yr (Bosch website: ±0.2)",
  "power": [],
  "price": "US$3.58",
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
  "note": "Gel-filled, liquid resistant. The WeSense firmware does not read it yet",
  "specs": [],
  "info": "BMP585"
 },
 {
  "name": "LPS22HH",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.33 hPa/yr; solder ±0.5",
  "power": [],
  "price": "US$5.20",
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
  "note": "",
  "specs": [],
  "info": "LPS22HH"
 },
 {
  "name": "BMP388",
  "type": "Pressure",
  "priority": "Other",
  "status": "Supported, untested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "±0.33 hPa/12 months",
  "power": [],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/BMP388.pdf"
   ]
  ],
  "note": "One-time offset (optional). About twice the BMP390's rated drift.",
  "specs": [],
  "info": "BMP388"
 },
 {
  "name": "SPL16-001",
  "type": "Pressure",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "0.5 hPa/12 months",
  "power": [],
  "price": "US$3.63",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2684430"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "MS5611",
  "type": "Pressure",
  "priority": "2",
  "status": "Tested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "±1 hPa/yr",
  "power": [
   "0.9-12.5 uA at 1 reading/s (by oversampling)",
   "Idle: 0.02 uA",
   "1.8-3.6V. 1.4 mA peak"
  ],
  "price": "NZ$7",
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
  "alias": "GY-63"
 },
 {
  "name": "VEML7700",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": 2,
  "maint": "High (4)",
  "drift": "Not found",
  "power": [],
  "price": "US$1.08",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C504893"
   ]
  ],
  "note": "Reported erratic above 70,000 lux",
  "specs": []
 },
 {
  "name": "VEML6030",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.78",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C132182"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "VEML6035",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.49",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2655158"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "OPT3004",
  "type": "Light",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.80",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5220076"
   ]
  ],
  "note": "Close match to the human eye",
  "specs": []
 },
 {
  "name": "OPT4001",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.99",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17612395"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "OPT3001",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$27.00",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2876782"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "LTR-329ALS-01",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.55",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C284894"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "LTR-303ALS-01",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.53",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C364577"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "BH1750FVI",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": 3,
  "maint": "Good (2)",
  "drift": "Not found",
  "power": [],
  "price": "US$0.92",
  "links": [
   [
    "PDF",
    "/datasheets/BH1750.pdf"
   ],
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C78960"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "BH1730FVC",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.59",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C79616"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "APDS-9306-065",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.88",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2649498"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "AS7341",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$7.51",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2649486"
   ]
  ],
  "note": "11 spectral channels",
  "specs": []
 },
 {
  "name": "TSL25721FN",
  "type": "Light",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$2.23",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C22413983"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "AS7331",
  "type": "UV",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$4.91",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5793699"
   ]
  ],
  "note": "Separate UVA, UVB and UVC channels",
  "specs": []
 },
 {
  "name": "ICS-43434",
  "type": "Noise",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$4.25",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5656610"
   ]
  ],
  "note": "I2S only.",
  "specs": []
 },
 {
  "name": "ICS-43432",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$9.52",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C574021"
   ]
  ],
  "note": "I2S only.",
  "specs": []
 },
 {
  "name": "SPH0645LM4H-B",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": 3,
  "maint": "Very High (5)",
  "drift": "Not found",
  "power": [],
  "price": "US$0.04",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C255205"
   ]
  ],
  "note": "I2S only.",
  "specs": []
 },
 {
  "name": "IM72D128",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$3.04",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5119248"
   ]
  ],
  "note": "PDM only. IP57 dust and water resistant",
  "specs": []
 },
 {
  "name": "IM73D122",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$2.55",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5563886"
   ]
  ],
  "note": "PDM only.",
  "specs": []
 },
 {
  "name": "IM69D130V01",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$3.78",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C536262"
   ]
  ],
  "note": "PDM only.",
  "specs": []
 },
 {
  "name": "MMICT5838-00-012",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$7.48",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7230692"
   ]
  ],
  "note": "PDM only.",
  "specs": []
 },
 {
  "name": "MSM261S4030H0R",
  "type": "Noise",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.92",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2840615"
   ]
  ],
  "note": "I2S only.",
  "specs": []
 },
 {
  "name": "INA260AIPWR",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.15 % after 1000 h at 150 °C",
  "power": [],
  "price": "US$6.98",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2155885"
   ]
  ],
  "note": "Built-in shunt",
  "specs": []
 },
 {
  "name": "INA228",
  "type": "Power Monitoring",
  "priority": "2",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$5.67",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2887910"
   ]
  ],
  "note": "85 V, with energy counter",
  "specs": []
 },
 {
  "name": "INA237",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.87",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2864837"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA236",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.91",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5443912"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA232",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.16",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5447660"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA234",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.61",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C4371066"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA230",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.63",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C882784"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA231",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.42",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2653841"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "INA745",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.63",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C35213810"
   ]
  ],
  "note": "Built-in shunt",
  "specs": []
 },
 {
  "name": "INA3221",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.68",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C181255"
   ]
  ],
  "note": "Three channels",
  "specs": []
 },
 {
  "name": "INA219",
  "type": "Power Monitoring",
  "priority": "2",
  "status": "Supported, untested",
  "stability": 5,
  "maint": "Excellent (1)",
  "drift": "Not found",
  "power": [
   "0.7 mA",
   "Idle: 6 uA",
   "3.0-5.5V"
  ],
  "price": "NZ$1-5",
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
  "info": "INA219"
 },
 {
  "name": "PAC1934T-I/JQ",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$3.07",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C623960"
   ]
  ],
  "note": "Four channels",
  "specs": []
 },
 {
  "name": "PAC1954T-E/4MX",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$4.74",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3687526"
   ]
  ],
  "note": "Four channels",
  "specs": []
 },
 {
  "name": "LTC2945CUD#TRPBF",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$11.88",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C683678"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "ISL28022FRZ-T",
  "type": "Power Monitoring",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$2.11",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5741743"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SEN55",
  "type": "Multi-Sensor Modules",
  "priority": "2",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (1.5)",
  "drift": "PM 1.25 µg/m³/yr",
  "power": [
   "63 mA (6.8 mA gas and T/H only)",
   "Idle: 2.6 mA",
   "4.5-5.5V"
  ],
  "price": "NZ$65-80",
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
  "note": "All-in-one convenience. No CO2. VOC/NOx components have drift caveats.",
  "specs": [
   "T/H grade: Premium (+-0.2C, +-1.5%RH)",
   "Module price: NZ$50-65"
  ],
  "info": "SEN55"
 },
 {
  "name": "SEN65",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "PM 1.25 µg/m³/yr",
  "power": [],
  "price": "US$24.18",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C52202591"
   ]
  ],
  "note": "PM, VOC, NOx, humidity, temperature",
  "specs": []
 },
 {
  "name": "SEN54",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "PM 1.25 µg/m³/yr (SEN5x datasheet)",
  "power": [
   "63 mA (6.5 mA gas and T/H only)",
   "Idle: 0.7 mA",
   "4.5-5.5V"
  ],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/SEN5x.pdf"
   ]
  ],
  "note": "PM, VOC, NOx, humidity, temperature",
  "specs": [
   "T/H grade: Standard (+-0.45C, +-4.5%RH)",
   "Module price: NZ$45-55"
  ],
  "info": "SEN54"
 },
 {
  "name": "SEN68",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (1.5)",
  "drift": "PM 2 µg/m³/yr (preliminary SEN6x datasheet)",
  "power": [
   "75 mA",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "price": "US$50.90",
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
  "note": "PM, VOC, NOx, formaldehyde, humidity, temperature. No CO2. Preliminary datasheet",
  "specs": [
   "T/H grade: Premium",
   "Module price: NZ$80-100"
  ],
  "info": "SEN68"
 },
 {
  "name": "SEN66",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": 4,
  "maint": "Very Good (2)",
  "drift": "PM 2 µg/m³/yr; CO2 ±(5 ppm + 0.5 %)/yr after five years (stress max ±(5 ppm + 2 %))",
  "power": [
   "90 mA",
   "Idle: 3.3 mA",
   "3.3V"
  ],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/SEN6x.pdf"
   ]
  ],
  "note": "PM, VOC, NOx, CO2, humidity, temperature. Preliminary datasheet",
  "specs": [
   "T/H grade: Standard",
   "Module price: NZ$70-85"
  ],
  "info": "SEN66"
 },
 {
  "name": "SEN63C",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "PM 2 µg/m³/yr",
  "power": [],
  "price": "US$26.35",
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
  "note": "PM, CO2, humidity, temperature. Preliminary datasheet",
  "specs": []
 },
 {
  "name": "SEN62",
  "type": "Multi-Sensor Modules",
  "priority": "Other",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "PM 2 µg/m³/yr",
  "power": [],
  "price": "US$16.92",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54308787"
   ]
  ],
  "note": "PM, humidity, temperature",
  "specs": []
 },
 {
  "name": "FHT40-DD",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.3 %/yr",
  "power": [],
  "price": "US$0.96",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C51901045"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "GXHTC3C",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <0.5 %/yr, T <0.02 °C/yr",
  "power": [],
  "price": "US$0.74",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2913568"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "HTU21D",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH 0.5 %/yr, T 0.04 °C/yr",
  "power": [],
  "price": "US$1.39",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C83479"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "HTS221",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH 0.5 %/yr, T 0.05 °C/yr",
  "power": [],
  "price": "US$5.32",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C91142"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "BME280",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Excellent (1)",
  "drift": "RH 0.5 %/yr, pressure ±1.0 hPa/yr",
  "power": [],
  "price": "US$11.70",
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
  "specs": []
 },
 {
  "name": "AHT21B",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <1 %/yr, T <0.04 °C/yr",
  "power": [],
  "price": "US$1.60",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012624"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "AHT20",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Supported, untested",
  "stability": 2,
  "maint": "Low (4.5)",
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [
   "23 uA",
   "Idle: 0.25 uA max",
   "2.0-5.5V"
  ],
  "price": "US$0.79",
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
  "note": "Moderate drift. Poor long-term confidence. Use SHT4x instead.",
  "specs": [
   "Temperature Accuracy: +-0.3C",
   "Humidity Accuracy: +-2% RH",
   "I2C Address: 0x38"
  ],
  "info": "AHT20"
 },
 {
  "name": "AHT25",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [],
  "price": "US$1.79",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012623"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "CHT20MEMS",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "RH <1 %/yr, T <0.1 °C/yr",
  "power": [],
  "price": "US$0.65",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C26159166"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "GXHT40AD",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.83",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C48887140"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "GXHT40AD"
 },
 {
  "name": "HPP845E031R4",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$3.25",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3664360"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "HPP845E031R4"
 },
 {
  "name": "AHT30",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.71",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45354925"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "AHT30"
 },
 {
  "name": "CHT40MEMS",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.54",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54305346"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "CHT40MEMS"
 },
 {
  "name": "CHT832x",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Good (2.5)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Budget capacitive part",
  "specs": [],
  "info": "CHT832x"
 },
 {
  "name": "DHT22 / AM2302",
  "type": "Temperature and Humidity",
  "priority": "No",
  "status": "Untested",
  "stability": 1,
  "maint": "Poor (5)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "1-wire only. Poor accuracy and stability; proprietary 1-wire bus",
  "specs": []
 },
 {
  "name": "AS6221",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.51",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3663150"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "AS6221"
 },
 {
  "name": "ADT7420",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$10.30",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C89843"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "ADT7420"
 },
 {
  "name": "ADT7422",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$7.89",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C1021554"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "ADT7422"
 },
 {
  "name": "MCP9808",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": 1,
  "maint": "Low (4)",
  "drift": "Not found",
  "power": [],
  "price": "US$2.20",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C94847"
   ]
  ],
  "note": "Needs field calibration",
  "specs": []
 },
 {
  "name": "TMP112",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.52",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C41613864"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "TMP112"
 },
 {
  "name": "P3T1755",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.54",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C20234291"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "P3T1755"
 },
 {
  "name": "MAX30205",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$9.52",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C476171"
   ]
  ],
  "note": "Designed for body temperature",
  "specs": [],
  "info": "MAX30205"
 },
 {
  "name": "STTS22H",
  "type": "Temperature Only",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$2.20",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2969838"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "STTS22H"
 },
 {
  "name": "Sunrise 006-0-0008",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Sold by CO2Meter at about US$59. Maker claims a life over 15 years (web figure)",
  "specs": [],
  "info": "Sunrise 006-0-0008"
 },
 {
  "name": "CM1107N",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [
   [
    "Datasheet",
    "https://endrich.com/Datenblätter/Sensoren/Gassensoren/CM1107N.pdf"
   ]
  ],
  "note": "Dual-beam NDIR, self-correction off by default. Datasheet claims a life of 10 years or more",
  "specs": [],
  "info": "CM1107N"
 },
 {
  "name": "STCC4",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$11.31",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C49191471"
   ]
  ],
  "note": "Accuracy only ±(100 ppm + 10%)",
  "specs": []
 },
 {
  "name": "T6793",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$46.81",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C6278728"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "T6793"
 },
 {
  "name": "MH-Z19B",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": 1,
  "maint": "Low (5)",
  "drift": "Not found",
  "power": [],
  "price": "US$29.55",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C242514"
   ]
  ],
  "note": "Automatic correction",
  "specs": []
 },
 {
  "name": "S88",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Relies on automatic correction. About US$123 at DigiKey",
  "specs": []
 },
 {
  "name": "ACD1200",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$9.65",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C45354800"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "ACD1200"
 },
 {
  "name": "CM1106-C",
  "type": "CO2",
  "priority": "No",
  "status": "Tested",
  "stability": 1,
  "maint": "Low (5)",
  "drift": "Not found",
  "power": [
   "Under 45 mA",
   "Idle: not specified",
   "4.5-5.5V"
  ],
  "price": "",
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
  "info": "CM1106-C"
 },
 {
  "name": "C8 CO2 sensor (AliExpress)",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/Aliexpress%20C8%20CO2%20Sensor.pdf"
   ]
  ],
  "note": "Unbranded module",
  "specs": [],
  "info": "C8 CO2 sensor (AliExpress)"
 },
 {
  "name": "K30",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "Medium (3)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "UART only. Single-channel NDIR that depends on automatic correction",
  "specs": []
 },
 {
  "name": "GMT/GMP (Vaisala)",
  "type": "CO2",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Reference instrument, US$600 to 1,500",
  "specs": []
 },
 {
  "name": "BMV080",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$15.19",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C17389571"
   ]
  ],
  "note": "No fan, very small",
  "specs": [],
  "info": "BMV080"
 },
 {
  "name": "SN-GCJA5",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Listed as obsolete",
  "specs": []
 },
 {
  "name": "PMSA003I",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "About US$40 as a breakout board. Optics can foul",
  "specs": []
 },
 {
  "name": "PMS7003M",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$15.12",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C89094"
   ]
  ],
  "note": "Optics can foul; same type as the PMS5003",
  "specs": []
 },
 {
  "name": "PMS5003",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Tested",
  "stability": 2,
  "maint": "Low (4.5)",
  "drift": "Drifted in a 320-day field study",
  "power": [
   "Up to 100 mA",
   "Idle: Up to 200 uA",
   "4.5-5.5V"
  ],
  "price": "US$16.23",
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
  "info": "PMS5003"
 },
 {
  "name": "SDS011",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "Low (4.5)",
  "drift": "Not found",
  "power": [
   "70 mA",
   "Idle: Under 4 mA",
   "5V"
  ],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/SDS011.pdf"
   ]
  ],
  "note": "Same drift and cleaning issues as PMS5003.",
  "specs": [],
  "info": "SDS011"
 },
 {
  "name": "HPMA115S0-HLO",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$16.40",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2992355"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "HPMA115S0-HLO"
 },
 {
  "name": "BAM 1020 (Met One)",
  "type": "Particulate Matter",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Regulatory reference instrument, US$20,000 or more",
  "specs": []
 },
 {
  "name": "BMP384",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±0.7 hPa/12 months",
  "power": [],
  "price": "US$2.53",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5577555"
   ]
  ],
  "note": "Gel-filled",
  "specs": []
 },
 {
  "name": "MS560702BA03-50",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa/yr",
  "power": [],
  "price": "US$4.19",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C97627"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "MS563702BA03-50",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa/yr",
  "power": [],
  "price": "US$6.84",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3033010"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "LPS28DF",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa/yr",
  "power": [],
  "price": "US$4.75",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3263277"
   ]
  ],
  "note": "Water resistant",
  "specs": []
 },
 {
  "name": "LPS27HH",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "1 hPa/yr; solder ±0.5",
  "power": [],
  "price": "US$5.27",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3010792"
   ]
  ],
  "note": "Water resistant",
  "specs": []
 },
 {
  "name": "LPS33",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa",
  "power": [],
  "price": "US$2.39",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3210737"
   ]
  ],
  "note": "Water resistant",
  "specs": []
 },
 {
  "name": "ICP-10111",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa/yr",
  "power": [],
  "price": "US$1.38",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5772344"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "DPS368",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1 hPa",
  "power": [],
  "price": "",
  "links": [],
  "note": "",
  "specs": []
 },
 {
  "name": "HP203B",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "±1.5 hPa after 1 year",
  "power": [],
  "price": "US$1.26",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C138665"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "MS583730BA01-50",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": 4,
  "maint": "Excellent (1.5)",
  "drift": "Not found",
  "power": [],
  "price": "US$9.38",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2887941"
   ]
  ],
  "note": "Depth sensor",
  "specs": [],
  "info": "MS583730BA01-50"
 },
 {
  "name": "LPS25HB",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$4.63",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C87898"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "LPS25HB"
 },
 {
  "name": "HSFPAR004A",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$2.68",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C470800"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "HSFPAR004A"
 },
 {
  "name": "ILPS28QS",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$7.09",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5267414"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "ILPS28QS"
 },
 {
  "name": "MPL3115A2R1",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$6.27",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54429"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "MPL3115A2R1"
 },
 {
  "name": "HSPPAD132A",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$12.04",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C351181"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "HSPPAD132A"
 },
 {
  "name": "ICP-10125",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$6.38",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C2938820"
   ]
  ],
  "note": "Waterproof",
  "specs": [],
  "info": "ICP-10125"
 },
 {
  "name": "BMP280",
  "type": "Pressure",
  "priority": "No",
  "status": "Supported, untested",
  "stability": 3,
  "maint": "Good (2)",
  "drift": "±1.0 hPa/yr",
  "power": [
   "2.8 uA at 1 reading/s",
   "Idle: 0.1 uA",
   "1.71-3.6V"
  ],
  "price": "",
  "links": [
   [
    "PDF",
    "/datasheets/BMP280.pdf"
   ]
  ],
  "note": "High solder drift risk. Needs one-time offset calibration. Use BMP390 or MS5611 instead.",
  "specs": [
   "Pressure Accuracy: +-1.0 hPa",
   "I2C Address: 0x76 or 0x77"
  ],
  "info": "BMP280"
 },
 {
  "name": "BMP180",
  "type": "Pressure",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "Low (4.5)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Old part with temperature-related drift",
  "specs": []
 },
 {
  "name": "VEML6075",
  "type": "UV",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "High (4)",
  "drift": "Not found",
  "power": [],
  "price": "US$3.41",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C75329"
   ]
  ],
  "note": "Discontinued",
  "specs": []
 },
 {
  "name": "SI1145",
  "type": "UV",
  "priority": "No",
  "status": "Untested",
  "stability": 1,
  "maint": "Medium (3.5)",
  "drift": "Estimates UV from visible/IR",
  "power": [],
  "price": "US$6.60",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3678548"
   ]
  ],
  "note": "Estimates UV from visible and infrared light; not a UV sensor",
  "specs": []
 },
 {
  "name": "GUVA-S12SD",
  "type": "UV",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$14.63",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C7200747"
   ]
  ],
  "note": "Analogue output, needs an extra converter",
  "specs": []
 },
 {
  "name": "ML8511",
  "type": "UV",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "Low (4)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "analogue only. Analogue output; degrades in sunlight",
  "specs": []
 },
 {
  "name": "I2C decibel meter module",
  "type": "Noise",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "Very High (5)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Ready-made dB(A) module, about US$30 to 50",
  "specs": []
 },
 {
  "name": "MAX9814",
  "type": "Noise",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Medium (3)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "analogue only. Analogue microphone amplifier",
  "specs": []
 },
 {
  "name": "ACS712",
  "type": "Power Monitoring",
  "priority": "No",
  "status": "Untested",
  "stability": 1,
  "maint": "Medium (3.5)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "analogue only. Analogue Hall sensor, noisy, needs offset calibration",
  "specs": []
 },
 {
  "name": "SGP41",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Supported, untested",
  "stability": 2,
  "maint": "High (4)",
  "drift": "Relative index only",
  "power": [
   "3.0 mA",
   "Idle: 34 uA",
   "1.7-3.6V"
  ],
  "price": "US$7.16",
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
  "info": "SGP41"
 },
 {
  "name": "SGP40",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "High (4)",
  "drift": "Relative index only",
  "power": [
   "2.6 mA",
   "Idle: 34 uA",
   "1.7-3.6V"
  ],
  "price": "US$7.49",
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
  "info": "SGP40"
 },
 {
  "name": "BME690",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Pressure ±1 hPa/yr; gas-score drift 0.012 F1/yr",
  "power": [],
  "price": "US$9.92",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C42431867"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "BME688",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": 2,
  "maint": "High (4)",
  "drift": "Pressure ±1.0 hPa/yr; gas-score drift 0.012 F1/yr",
  "power": [],
  "price": "US$11.50",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3664478"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "BME680",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Tested",
  "stability": 2,
  "maint": "Medium (3.5)",
  "drift": "Pressure ±1.0 hPa/yr, RH 0.5 %/yr",
  "power": [
   "3.7 uA at 1 reading/s without gas. With gas: 0.09 mA (every 300s), 0.9 mA (every 3s), 12 mA (every 1s)",
   "Idle: 0.15 uA",
   "1.71-3.6V"
  ],
  "price": "US$10.87",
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
  "info": "BME680"
 },
 {
  "name": "ENS160-BGLM",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$5.70",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3659288"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "ENS161",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$0.50",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C20416840"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "AGS10",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$1.62",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C3012632"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "ZMOD4410AI1R",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$12.39",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C5342493"
   ]
  ],
  "note": "",
  "specs": []
 },
 {
  "name": "SFA40",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$23.34",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C54863645"
   ]
  ],
  "note": "Formaldehyde",
  "specs": []
 },
 {
  "name": "Gravity gas probes (NO2, CO, O3)",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Medium (3)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Probes wear out in about 2 years",
  "specs": []
 },
 {
  "name": "Electrochemical HCHO modules",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Medium (3)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Probes wear out in about 2 years",
  "specs": []
 },
 {
  "name": "Electrochemical SO2 modules",
  "type": "VOC and Gas",
  "priority": "No",
  "status": "Untested",
  "stability": 3,
  "maint": "Medium (3)",
  "drift": "Not found",
  "power": [],
  "price": "",
  "links": [],
  "note": "Probes wear out in about 2 years and need calibration",
  "specs": []
 },
 {
  "name": "SEN69C",
  "type": "Multi-Sensor Modules",
  "priority": "No",
  "status": "Untested",
  "stability": null,
  "maint": null,
  "drift": "Not found",
  "power": [],
  "price": "US$62.47",
  "links": [
   [
    "Listing",
    "https://jlcpcb.com/partdetail/C55491212"
   ]
  ],
  "note": "",
  "specs": [],
  "info": "SEN69C"
 }
]
