# Firmware Configuration

Settings are stored on the board, not built into the firmware. They survive firmware updates.

## Changing settings

Connect the board by USB and use the form on the [web flasher](https://wesense-earth.github.io/wesense-sensor-firmware/). Or type into any serial monitor at 115200 baud:

| Command | Does |
|---|---|
| `wesense get` | Lists every setting. Passwords and keys show as `*` |
| `wesense set location=office` | Changes one setting |
| `wesense reboot` | Restarts the board so changes take effect |
| `wesense erase` | Returns every setting to its default |

A board with `deep_sleep=1` listens only while awake. To start over, reinstall from the web flasher with **Erase device** ticked.

A new board waits until the settings it needs are filled in: `country`, `subdivision`, `location`, then `wifi_ssid` for WiFi and `lora_region` for LoRaWAN.

## This sensor

| Setting | Meaning |
|---|---|
| `country`, `subdivision` | ISO 3166 codes in lowercase, such as `nz` and `auk` |
| `location` | Name of this sensor, such as `office` |
| `name_prefix` | Optional name shared by all your sensors |
| `deployment` | `1` indoor, `2` outdoor, `3` mixed |
| `node_info`, `node_info_url` | Optional public description and link |
| `beetle_c6` | `1` for a DFRobot Beetle ESP32-C6 |
| `tbeam_t3s3` | `1` if a T-Beam T3 S3 is not detected |

## Network

| Setting | Default | Meaning |
|---|---|---|
| `wifi_ssid`, `wifi_password` | | 2.4 GHz network. ESP32 does not support 5 GHz |
| `mqtt_server` | `mqtt.wesense.earth` | Broker. Use your own station's address to send there |
| `mqtt_port` | `8883` | 8883 encrypted, 1883 unencrypted |
| `mqtt_tls` | `1` | Encrypts the connection, trusting Let's Encrypt (ISRG Root X1) certificates |
| `mqtt_user`, `mqtt_password` | | Broker login |
| `wifi_on`, `mqtt_on` | `1` | Turn either off |
| `wifi_time_only` | `0` | Use WiFi only to set the clock |

For a broker with a self-signed certificate, replace the CA in `src/ca_cert.h` and build the firmware yourself.

## Position and time

| Setting | Meaning |
|---|---|
| `latitude`, `longitude`, `altitude` | Where the sensor is. Without a position the network cannot file your readings under a region. Boards with GPS find it themselves |
| `gps_privacy` | Published accuracy: `2` about 100 m (default), `1` about 1 km, `0` exact |
| `gps_time` | `1` takes the time from GPS |
| `gmt_offset`, `dst_offset` | Local time offset in seconds. Stored data is always UTC |

## LoRaWAN

LoRaWAN is off by default. Set `lorawan_off=0`, then:

| Setting | Meaning |
|---|---|
| `lora_region` | `AU915`, `US915`, `EU868`, `AS923`, `IN865`, `KR920` or `CN470` |
| `app_eui`, `dev_eui`, `app_key` | From your device's page in the TTN console, as hex |

## Power, updates and remote access

| Setting | Meaning |
|---|---|
| `battery`, `battery_pin` | Battery monitoring, and the ADC pin if the board has no power chip |
| `deep_sleep` | Sleep between readings |
| `update_mode`, `update_own`, `update_url`, `update_key`, `push_password` | See [Firmware Updates](/getting-started/firmware-update) |
| `telnet_on`, `telnet_pass`, `telnet_ip` | Remote serial monitor over your network. It starts only when `telnet_pass` is set; `telnet_ip` limits it to one computer |
| `syslog_on`, `syslog_host`, `syslog_port` | Send logs to a syslog server |

## Sensors

Connected sensors are detected automatically. To ignore one, set its `no_` setting to `1`: `no_sht4x`, `no_tmp117`, `no_aht20`, `no_scd4x`, `no_scd30`, `no_cm1106`, `no_c8co2`, `no_sgp41`, `no_bmp280`, `no_bmp390`, `no_ms5611`, `no_bme680`, `no_pms5003`, `no_ina219`, `no_gps`, `no_pmu`, `no_display`.

`sht4x_model` forces the SHT4x model name; leave it empty to read it from the sensor. `above_3000m` is for nodes above 3000 m.

### Per-reading temperature and humidity switches

A CO2 or pressure sensor often measures temperature, and sometimes humidity, as a side feature. Each of these readings has its own switch, so you can keep the main reading and drop the side one: `no_<sensor>_t` for temperature and `no_<sensor>_h` for humidity, for example `no_scd4x_t`.

Three are **on by default** (the reading is not published), because they are not a trustworthy measure of the air:

| Switch | Why |
|---|---|
| `no_ms5611_t` | The MS5611 is a pressure sensor. Its temperature is there to compensate its own pressure measurement and reports how warm the chip is |
| `no_scd30_t`, `no_scd30_h` | The SCD30 reads about 2 °C high, from self-heating, so its relative humidity reads low. CO2 is not affected |

The firmware does not correct these errors, it leaves the readings out. Where several sensors report the same quantity the best one wins, the SHT4x first.

## Built into the firmware

The values below are constants at the top of `src/main.cpp`. Changing them means [building the firmware](/getting-started/firmware-setup#building-from-source).

### Reading Intervals

```cpp
const unsigned long TEMP_HUMIDITY_INTERVAL_MS = 120000;  // 2 minutes
const unsigned long CO2_INTERVAL_MS = 60000;             // 1 minute
const unsigned long VOC_NOX_INTERVAL_MS = 90000;         // 1.5 minutes
const unsigned long PMS5003_INTERVAL_MS = 60000;         // 1 minute
const unsigned long PRESSURE_INTERVAL_MS = 180000;       // 3 minutes
const unsigned long INA219_INTERVAL_MS = 30000;          // 30 seconds
const unsigned long GPS_BATTERY_INTERVAL_MS = 900000;    // 15 minutes
```

How often each sensor type is read. The defaults are tuned for a good balance of data resolution and power consumption. The MQTT publish interval (every 5 minutes) batches these readings.

### CO2 Sensor Calibration

```cpp
const bool ENABLE_SCD30_ASC_BY_DEFAULT = false;
const bool USE_EXTERNAL_SENSORS_FOR_SCD30_COMPENSATION = false;

const bool ENABLE_SCD4X_ASC_BY_DEFAULT = false;

const bool ENABLE_CM1106C_ABC_BY_DEFAULT = false;
```

| Setting | Meaning |
|---------|---------|
| `ENABLE_SCD30_ASC_BY_DEFAULT` | Enable Automatic Self-Calibration for SCD30. Requires the sensor to see fresh outdoor air (~400ppm) for at least 1 hour daily. |
| `USE_EXTERNAL_SENSORS_FOR_SCD30_COMPENSATION` | Use the SHT4x for temperature/humidity compensation instead of the SCD30's internal sensors. |
| `ENABLE_SCD4X_ASC_BY_DEFAULT` | Same as above but for SCD40/41. |
| `ENABLE_CM1106C_ABC_BY_DEFAULT` | Enable Automatic Baseline Correction for CM1106-C. Only enable if the sensor regularly sees fresh air. |

These can also be toggled remotely via [MQTT commands](/getting-started/managing-your-sensor).

### Calibration State Tracking

```cpp
const bool ENABLE_CALIBRATION_STATE_TRACKING = true;
const bool SUPPRESS_DATA_DURING_CALIBRATION = true;
```

When enabled, the firmware tracks which sensors are still in their calibration warmup period and suppresses their data until calibration is complete. This prevents inaccurate readings from reaching the database during sensor warmup.

### I2C Bus Isolation (Advanced)

```cpp
const bool ISOLATE_PRESSURE_SENSORS = false;
```

If pressure sensor readings are stuck or erratic due to I2C bus interference, enable this to move pressure sensors to the secondary I2C bus. Only works on boards with dual I2C controllers (not ESP32-C3).

### LoRaWAN interval

```cpp
const unsigned long LORAWAN_TX_INTERVAL_MS = 1200000;  // 20 minutes
```

See the [Quick Start LoRaWAN section](/getting-started/quick-start#lorawan-no-wifi-needed) for adjusting this to your gateway distance.

#### AU915 data rate compatibility (Australia / New Zealand)

AU915 enforces a 400 ms dwell-time limit, which caps the maximum payload per data rate. The firmware's V2 protobuf encoding packs ~35 bytes of header plus 7–9 bytes per sensor, so most realistic sensor sets fit comfortably at DR4 or better:

| Data Rate | Spreading Factor | Max Payload | V2 Sensors That Fit | Range    |
| --------- | ---------------- | ----------- | ------------------- | -------- |
| DR2       | SF10             | 11 bytes    | Header only         | Best     |
| DR3       | SF9              | 53 bytes    | 2 sensors           | Good     |
| DR4       | SF8              | 125 bytes   | 10 sensors          | Medium   |
| DR5       | SF7              | 222 bytes   | 12+ sensors (all)   | Shortest |

In practice this means even a marginal gateway link (DR4) can transmit a full WeSense node's worth of readings — temperature, humidity, CO2, VOC/NOx, particulates, pressure — in a single uplink. Devices choose data rate automatically via TTN's ADR (Adaptive Data Rate) based on link quality, so you don't normally configure this directly.
