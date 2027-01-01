# Firmware Configuration

Settings are stored on the board, not built into the firmware. They survive firmware updates.

## Changing settings

Connect the board by USB and use the [web flasher](https://wesense.earth/flasher/) in a [browser with Web Serial](https://caniuse.com/web-serial) such as Brave or Firefox.

### The settings page

Press **Connect to the board**. The form shows what is stored on the board, grouped and explained, with country and region as lists. Passwords and keys cannot be read back: the form shows only whether each is set, and leaving one empty keeps it.

- A field that differs from the board is marked **Not on the board yet**.
- **Save and restart the board** writes the changes, waits for the board to start and says so. The **Serial console** shows everything it prints.
- The browser remembers what you type and fills it in for your next board, apart from the sensor's own name, position and LoRaWAN keys. Passwords and keys are remembered only if you tick the box; they are stored unencrypted on your computer.
- **Save to a file** keeps a copy, and **Load from a file** fills the form from one. Before a file changes anything that decides where the sensor connects, or who can update or watch it, the page lists the changes and asks. Only load files you made yourself.

### By typing commands

In any serial monitor at 115200 baud:

| Command | Does |
|---|---|
| `wesense get` | Lists every setting. Passwords and keys show as `*` |
| `wesense set location=office` | Changes one setting |
| `wesense reboot` | Restarts the board so changes take effect |
| `wesense erase` | Returns every setting to its default |

A board with `deep_sleep=1` can be reached over USB only while awake, which includes 10 minutes after a reset. To start over, reinstall from the web flasher with **Erase everything first** ticked.

A new board waits until the settings it needs are filled in: `country`, `subdivision`, `location`, then `wifi_ssid` for WiFi and `lora_region` for LoRaWAN.

## This sensor

| Setting | Meaning |
|---|---|
| `country`, `subdivision` | ISO 3166 codes in lowercase, such as `nz` and `auk` |
| `location` | Name of this sensor, such as `office` |
| `name_prefix` | Name shared by all your sensors, such as your household: the sensor appears as `Smith_office` |
| `deployment` | `1` indoor, `2` outdoor, `3` mixed |
| `node_info`, `node_info_url` | Optional public description and link |
| `beetle_c6` | `1` for a DFRobot Beetle ESP32-C6 |
| `tbeam_t3s3` | `1` if a T-Beam T3 S3 is not detected |
| `rak3312` | `1` for a RAK3312 WisBlock |

## Network

| Setting | Default | Meaning |
|---|---|---|
| `wifi_ssid`, `wifi_password` | | 2.4 GHz network. ESP32 does not support 5 GHz |
| `mqtt_server` | `mqtt.wesense.earth` | Broker. Use your own station's address to send there |
| `mqtt_port` | `8883` | 8883 encrypted, 1883 unencrypted |
| `mqtt_tls` | `1` | Encrypts the connection, trusting Let's Encrypt (ISRG Root X1) certificates |
| `mqtt_user`, `mqtt_password` | | Broker login. For `mqtt.wesense.earth` use the [public login](#public-login), or your own |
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

### Public login

`mqtt.wesense.earth` accepts `public-sensor` with password `wesense-public` from anyone. It can send sensor readings, and cannot read them or send commands. A sensor using it can still be [commanded by its owner](#owning-your-boards) and can [update itself](/getting-started/firmware-update).

### Owning your boards

**A board with an owner key obeys its owner and nobody else. A board without one takes no commands over the network from anyone.** It sends its readings either way, with whatever MQTT login you give it.

In the [web flasher](https://wesense.earth/flasher/), connect the board and go to **Own this board**:

1. Create an owner key, or paste the one you already have. One key covers all your boards.
2. Write it down or save it to a file. No station stores it and it cannot be recovered.
3. Press **Use this key for this board**, then save the settings.

Only the public key made from your owner key goes on the board. Then command it from [My sensors](/getting-started/managing-your-sensor#my-sensors). To hand a board on, or to replace a lost key, put a different key on it over USB. Flashing with **Erase everything** removes the key. [Owner Keys](/architecture/owner-keys) explains how it works.

## LoRaWAN

LoRaWAN is off by default. Set `lorawan_off=0`, then:

| Setting | Meaning |
|---|---|
| `lora_region` | `AU915`, `US915`, `EU868`, `AS923`, `IN865`, `KR920` or `CN470` |
| `app_eui`, `dev_eui`, `app_key` | From your device's page in the TTN console, as hex |
| `lora_sf` | Radio speed: `0` for automatic (default), or a fixed `7` to `12`. See below |

### LoRaWAN speed

A higher spreading factor (SF) is slower and reaches further, and each packet holds less.

**Automatic** (`lora_sf=0`) suits most places. The sensor starts at SF9, the network speeds it up when the signal is good, and it slows down, over several hours, when it stops hearing from the network. To join the network it starts at SF9 and tries one step slower after each attempt that fails, then carries on at the speed that worked.

**Fixed** (`lora_sf=7` to `12`) is your choice to make for your site: too fast and the gateway does not hear the sensor.

| Region | Usable speeds |
|---|---|
| `US915` (North America) | SF7 to SF9 |
| `AU915` (Australia, New Zealand) and `AS923` | SF7 to SF9; SF10 to SF12 only if your network allows transmissions longer than 0.4 seconds (The Things Network does not) |
| `EU868` and other regions | SF7 to SF12 |

If a fixed speed cannot carry a reading, nothing is sent and the screen and serial log say so.

Readings are split over several packets at slow speeds. Every packet carries the sensor's ID and the time the readings were taken, so a lost packet loses only its own readings. In Europe at SF12, the legal limit on airtime means a set goes out about every 9 minutes rather than every 5.

A very long `node_info` or `node_info_url` is not sent at slow speeds. A name can be up to 24 characters; keep it to 18 or fewer so that it travels with the location at SF9. A name or note you clear on the sensor stays on the map for up to 3 days.

The screen's LoRa page shows the speed in use, and the sensor's popup on the map shows the speed and signal strength your network reports.

## Power, updates and remote access

| Setting | Meaning |
|---|---|
| `battery`, `battery_pin` | Battery monitoring, and the ADC pin if the board has no power chip. `battery` can also be changed [over MQTT](/getting-started/managing-your-sensor) with `system/power` |
| `deep_sleep` | Sleep between readings. A WiFi sensor sleeps only if it has no SCD4x, CM1106-C, SGP41, PMS5003 or GPS, and sends no gas readings while sleeping |
| `update_mode`, `update_own`, `update_url`, `update_key`, `push_password` | See [Firmware Updates](/getting-started/firmware-update) |
| `telnet_on`, `telnet_pass`, `telnet_ip` | Remote serial monitor over your network. It starts only when `telnet_pass` is set; `telnet_ip` limits it to one computer |
| `syslog_on`, `syslog_host`, `syslog_port` | Send logs to a syslog server |

## Sensors

Connected sensors are detected automatically. To ignore one, set its `no_` setting to `1`: `no_sht4x`, `no_tmp117`, `no_aht20`, `no_scd4x`, `no_scd30`, `no_cm1106`, `no_c8co2`, `no_sgp41`, `no_bmp280`, `no_bmp390`, `no_ms5611`, `no_bme680`, `no_pms5003`, `no_ina219`, `no_bmp5`, `no_ina226`, `no_tsl2591`, `no_ltr390`, `no_sps30`, `no_gps`, `no_pmu`, `no_display`.

`sht4x_model` forces the SHT4x model name; leave it empty to read it from the sensor. It can also be [set from My sensors](/getting-started/managing-your-sensor). `above_3000m` is for nodes above 3000 m.

The board cannot tell a BMP580 from a BMP581. Set `bmp5_model` to the one fitted, or its readings are named BMP58x.

The INA226 driver assumes a 0.1 ohm shunt, which measures up to 0.8 A. The SPS30 needs 5 V.

### PDM microphone (noise)

Set `mic_clk` and `mic_data` to the GPIO numbers the IM73D122 is wired to. Noise stays off until both are set (`-1` means none), and no board has a default.

- **ESP32 and ESP32-S3 only.** The ESP32-C3 and C6 cannot turn PDM into audio samples: with the pins set they print a message on the serial monitor and send no noise reading.
- A microphone has no ID, so whatever PDM microphone is on those pins is reported as an IM73D122.
- Each reading is a one-second dB(A) sample, not a continuous average, and reads low above about 6 kHz.
- Only the level is sent. No audio is stored or sent.
- Under 15 dB(A) is treated as no microphone. A floating or miswired data pin can still give a believable but wrong level.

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

### Publishing interval

```cpp
const unsigned long MQTT_PUBLISH_INTERVAL_MS = 300000;  // 5 minutes, over WiFi
const unsigned long LORAWAN_TX_INTERVAL_MS = 300000;    // 5 minutes, over LoRaWAN
```

Raise the LoRaWAN interval to save airtime, for instance at the edge of a gateway's range.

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

### Second I2C bus

If pressure readings are stuck or erratic because of I2C interference, wire the pressure sensor to the board's [second I2C bus](/hardware/board-configurations#i2c-bus-isolation-advanced). The firmware finds it there; nothing needs setting.

#### AU915 data rate compatibility (Australia / New Zealand)

AU915 enforces a 400 ms dwell-time limit, which caps the maximum payload per data rate. The firmware's V2 protobuf encoding packs ~35 bytes of header plus 7–9 bytes per sensor, so most realistic sensor sets fit comfortably at DR4 or better:

| Data Rate | Spreading Factor | Max Payload | V2 Sensors That Fit | Range    |
| --------- | ---------------- | ----------- | ------------------- | -------- |
| DR2       | SF10             | 11 bytes    | Header only         | Best     |
| DR3       | SF9              | 53 bytes    | 2 sensors           | Good     |
| DR4       | SF8              | 125 bytes   | 10 sensors          | Medium   |
| DR5       | SF7              | 222 bytes   | 12+ sensors (all)   | Shortest |

In practice this means even a marginal gateway link (DR4) can transmit a full WeSense node's worth of readings — temperature, humidity, CO2, VOC/NOx, particulates, pressure — in a single uplink. Devices choose data rate automatically via TTN's ADR (Adaptive Data Rate) based on link quality, so you don't normally configure this directly.
