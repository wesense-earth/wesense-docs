# Managing Your Sensor

Once your sensor is deployed, you can manage it remotely: calibrate sensors, check status, update its location and restart it without physical access.

::: warning Who can command a sensor
**A board with an owner key obeys its owner and nobody else: not the station it reports to, and not anyone holding an MQTT password. A board without one takes no commands over the network from anyone.** Either can be set up over USB.
:::

[Give your board an owner key](/getting-started/firmware-configuration#owning-your-boards), then send commands from [My sensors](#my-sensors). A command is a name, such as `sensor/scd4x/calibrate`, and sometimes a value, such as `400`. The tables below list them.

The board replies to every command it accepts, and says why it refused one signed by its owner, with a status (`SUCCESS`, `ERROR`, or `INFO`), a message and a timestamp, on `{deviceTopicPrefix}/status/command`.

## Sensor Commands

### CO2 Sensors

#### SCD30 / SCD4x (Sensirion)

| Command | Action | Payload |
|---------|--------|---------|
| `sensor/scd4x/calibrate` | Calibrate to known CO2 level | PPM value (e.g. `400` for outdoor air) |
| `sensor/scd4x/asc_enable` | Enable Automatic Self-Calibration | — |
| `sensor/scd4x/asc_disable` | Disable ASC | — |
| `sensor/scd4x/asc_status` | Check ASC status | — |
| `sensor/scd4x/reset` | Reset sensor | — |
| `sensor/scd4x/selftest` | Run self-test | — |
| `sensor/scd4x/factory_reset` | Factory reset (wipes all calibration) | — |
| `sensor/scd4x/pressure_compensation_status` | Check pressure compensation | — |
| `sensor/scd4x/pressure_compensation_apply` | Apply pressure compensation | — |

The same commands are available for `scd30` (replace `scd4x` with `scd30` in the topic). The SCD30 also supports:

| Command | Action | Payload |
|---------|--------|---------|
| `sensor/scd30/set_interval` | Set measurement interval | Seconds (2-1800) |
| `sensor/scd30/set_altitude` | Set altitude compensation | Metres |
| `sensor/scd30/status` | Get sensor status | — |

#### CM1106-C

| Command | Action | Payload |
|---------|--------|---------|
| `sensor/cm1106c/calibrate` | Calibrate to known CO2 level | PPM value (400-1500) |
| `sensor/cm1106c/abc_enable` | Enable Automatic Baseline Correction | — |
| `sensor/cm1106c/abc_disable` | Disable ABC | — |
| `sensor/cm1106c/status` | Check sensor status | — |
| `sensor/cm1106c/serial_number` | Read serial number | — |
| `sensor/cm1106c/version` | Read firmware version | — |

### Air Quality

| Command | Action | Payload |
|---------|--------|---------|
| `sensor/sgp41/baseline_status` | Check VOC/NOx baseline learning status | — |
| `sensor/bme680/gas_heater` | Enable/disable gas heater | `ON` or `OFF` |

### Pressure

| Command | Action | Payload |
|---------|--------|---------|
| `sensor/bmp280/diagnostic` | Run diagnostic test | — |

### SHT4x (temperature and humidity)

SHT40, SHT41 and SHT45 look alike to the board, which tells them apart by serial number. A serial it has not seen is reported as `SHT4x`.

| Command | Description | Payload |
|---------|-------------|---------|
| `sensor/sht4x/status` | Model the board reports, and the sensor's serial number | — |
| `sensor/sht4x/set_model` | Set the model fitted | `SHT40`, `SHT41`, `SHT45`, or `detect` to go by the serial number |

If your sensor is reported as `SHT4x`, send its serial number and the model to the project in an [issue](https://github.com/wesense-earth/wesense-sensor-firmware/issues) so every board with that kind of serial can detect it.

## Device Commands

### LED Control

| Command | Action | Payload |
|---------|--------|---------|
| `device/led/set` | Control status LED | `ON`, `OFF`, `BLINK_FAST`, `BLINK_SLOW` |
| `device/display/on` | Turn the screen on | — |
| `device/display/off` | Turn the screen off | — |
| `device/display/status` | Check the screen | — |

### Location

| Command | Action | Payload |
|---------|--------|---------|
| `device/config/location` | Update sensor location | JSON: `{"latitude": -36.8, "longitude": 174.7, "name": "Auckland", "enable": true}` |
| `device/config/location_status` | Check current location | — |
| `device/config/location_reset` | Reset to firmware defaults | — |

This lets you move a sensor to a new location without reflashing the firmware.

## System Commands

| Command | Action | Payload |
|---------|--------|---------|
| `system/restart` | Restart the device | — (3-second delay for safety) |
| `system/update` | Check for a firmware update now, if [updates](/getting-started/firmware-update) are turned on | Any |
| `system/update_mode` | Choose whether the sensor checks for updates by itself each day, or only when you send `system/update`. Not available when updates are [turned off](/getting-started/firmware-update), which only USB can undo | `daily` or `manual` |
| `system/power` | Set whether the sensor runs from a battery. Turns battery monitoring on or off, without a restart | `battery` or `mains` |
| `system/status` | Get firmware version, power source, update setting, uptime, memory, connectivity and LoRaWAN speed | — |
| `system/syslog_enable` | Enable remote syslog | — |
| `system/syslog_disable` | Disable remote syslog | — |
| `system/syslog_status` | Check syslog status | — |

## Calibration Management

| Command | Action | Payload |
|---------|--------|---------|
| `system/calibration_status` | Status of all sensors' calibration | — |
| `system/calibration_reset` | Reset calibration state | `all` or sensor name (e.g. `scd4x`) |
| `system/calibration_restart` | Reset and restart calibration | `all` or sensor name |
| `system/calibration_backup` | Backup calibration data to MQTT | — |
| `system/calibration_restore` | Restore from backup | JSON calibration payload |
| `system/testing_enable` | Suppress ALL data (testing mode) | — |
| `system/testing_disable` | Resume normal publishing | — |

## My sensors

**My sensors** is a page published with the [web flasher](https://wesense.earth/flasher/my-sensors.html). A station's map links to it from its dashboard.

1. Add your owner key. Tick **Remember this key on this computer** to have it ready next time, and give each key a name if you have more than one. All the boards of all your keys appear in one list.
2. Tick the boards you want. Each shows its type, the end of its MAC address, its firmware version and when it was last heard from.
3. Choose what you want to do (check on it, restart, calibrate, set the location and so on), then press **Send** beside a command. Commands for a sensor appear only if a ticked board has that sensor, and go only to those boards.
4. Read each board's answer under its name, in a timed log. After an update check, the page watches the board's version and says what it is running. A board whose clock is wrong, or that has already obeyed the command, says why it refused. No answer means the board is asleep or offline, or your key is not the one on it.

**Advanced** holds calibration housekeeping and a box for typing any command from the tables above.

If the boards report to another station than the one shown under **Station**, change it there.

A board that sleeps between readings (`deep_sleep=1`, over WiFi) gets a command when it next wakes, within about 5 minutes, and its answer appears on the page by itself. One command can wait for a board at a time, so send the next once it has answered. See [Owner keys](/architecture/owner-keys#sleeping-boards). LoRaWAN sensors without WiFi take no commands; see [LoRaWAN](/architecture/lorawan#commands-and-updates).

## CO2 Calibration Tips

### SCD30 / SCD4x

See [CO2 Calibration](/getting-started/co2-calibration). The SCD30 takes the same `calibrate`, `asc_enable` and `asc_disable` commands as the SCD4x, under `sensor/scd30/`.

### CM1106-C — ABC Considerations

- ABC is **disabled by default** — the sensor uses factory calibration on startup.
- Only enable ABC if the sensor regularly sees outdoor air (~400ppm).
- ABC uses a 15-day cycle (vs 7 days for SCD4x).
- Incorrect ABC setup can cause a persistent 50-100ppm offset.

## Remote Debug via Telnet

If you enabled Secure Telnet in the [firmware configuration](/getting-started/firmware-configuration), you can connect to your sensor's serial output remotely:

```bash
telnet <sensor-ip-address> 23
```

This shows the same output as a USB serial monitor — sensor readings, connection status, errors, and calibration state. Useful for diagnosing issues without physical access.
