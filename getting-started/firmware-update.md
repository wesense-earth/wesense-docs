# Firmware Updates

You can update a WeSense sensor over USB with the Arduino IDE, the same way you first flashed it, or [over the air](#updating-over-the-air) without moving it.

## Before You Update

1. **Keep a copy of your configuration** — note your settings in `credentials.h` and `wesense-sensor-firmware.ino` (WiFi credentials, location, sensor settings, etc.). You'll need to re-apply these to the new firmware before flashing.
2. **Pull the latest firmware** from the [wesense-sensor-firmware repository](https://github.com/wesense-earth/wesense-sensor-firmware)
3. **Apply your configuration** to the new firmware files — copy across your WiFi credentials, location, deployment type, and any other settings you changed from the defaults

Calibration data (e.g. CO2 sensor calibration that takes 7 days) is stored in NVS on the device and is designed to survive firmware updates. However, this capability is still being evaluated for reliability — see [Firmware Configuration](/getting-started/firmware-configuration) for details.

## Flash the Update over USB

1. Open the updated `wesense-sensor-firmware.ino` in Arduino IDE
2. Verify your Arduino IDE settings are correct (see [Firmware Setup](/getting-started/firmware-setup)):
   - Board type matches your hardware
   - **Partition Scheme** set to **Minimal SPIFFS**
   - **USB CDC On Boot** enabled (C3/C6/S3 boards)
3. Connect your sensor via USB
4. Click **Upload**

The new firmware overwrites the previous version. Your sensor will restart automatically after flashing.

## Verify It's Working

Open the **Serial Monitor** (115200 baud) and check:

- WiFi connects successfully
- MQTT connects to your configured broker
- All expected sensors are detected
- Readings are being published

::: warning Don't leave it on your desk too long
It's good practice to check the serial output for a few minutes to confirm everything is working. However, don't leave your sensor running indoors for more than about 5 minutes if it's configured as an outdoor sensor — it will start sending indoor readings (e.g. your warm office temperature) to the archive under your outdoor location. With enough nodes in a region the network can handle occasional anomalies, but if you're the only node in your area this will show as incorrect data. Flash, verify, and redeploy promptly.
:::

## Reconnect and Redeploy

Once you've confirmed the update is working:

1. Disconnect the USB cable
2. Return the sensor to its deployment location
3. Power it on — it will reconnect to WiFi and MQTT automatically
4. Check the [live map](https://map.wesense.earth) to confirm data is flowing

## Updating over the Air

There are two ways, and one sensor supports both. Each accepts only firmware signed with your own key.

| | Push | Pull |
|---|---|---|
| Where the sensor is | Same network as your computer, or over a VPN | Anywhere with internet |
| What happens | Your computer sends the firmware to it | It downloads the firmware from your web server |
| You need | Its IP address or `name.local` | A password-protected HTTPS folder |

The sensor needs WiFi and MQTT switched on and deep sleep off. LoRaWAN-only sensors cannot be updated this way: firmware is far too big to send over LoRa.

The Arduino IDE's own network-port upload does not work, because it sends unsigned firmware.

### What you need on your computer

The tool, `tools/ota.py` in the firmware repository, runs on macOS. It uses the Arduino IDE, `openssl`, `scp`, and Python with `cryptography` and `paho-mqtt`.

### Set up once

1. Make your signing key: `tools/ota.py keygen`. It is saved in `~/.wesense/ota_private.pem`. **Back it up.** If you lose it, your sensors can only be updated over USB.
2. For each sensor, copy `credentials.h` to `devices/<name>.h` and fill in:

   | Setting | What it is |
   |---|---|
   | `#define OTA_ENABLED 1` | Turns updates on |
   | `#define OTA_PASSWORD` | Your password for push |
   | `#define OTA_HTTP_USER`, `OTA_HTTP_PASSWORD` | The login for your firmware folder (pull) |
   | `// OTA_FQBN:` | Board and options, with two app slots, such as `PartitionScheme=min_spiffs` |
   | `// OTA_TOPIC:` | The sensor's topic, `wesense/v2/wifi/{country}/{subdivision}/{device}`, shown in the serial output on each "Published v2 protobuf to" line |

3. Flash each sensor over USB one last time, with its file as `credentials.h`.

::: tip Settings in the sketch are shared
Only `credentials.h` is per sensor. Country, subdivision, disabled sensors and other settings in `wesense-sensor-firmware.ino` come from your copy of the sketch, so every sensor you update from it gets the same ones. Change them to match before updating a sensor that differs.
:::

### Push

```bash
tools/ota.py push devices/office.h --host 192.168.1.50
```

The sensor connects back to your computer, so allow incoming connections if your firewall asks.

### Pull

```bash
tools/ota.py pull devices/office.h --upload user@host:/srv/wesense-fw --url https://host/wesense-fw
```

The firmware file contains your WiFi and MQTT passwords, so the folder must require a login and must not list its contents. The tool will not send the update unless the server refuses a request without the password. The server's certificate must come from Let's Encrypt (ISRG Root X1).

Give the folder your web server's group once, so the web server can read uploads that other accounts cannot:

```bash
sudo chgrp caddy /srv/wesense-fw && sudo chmod 2750 /srv/wesense-fw
```

With Caddy (`caddy hash-password` makes the hash):

```
handle_path /wesense-fw/* {
    basic_auth {
        wesense-ota <hash>
    }
    root * /srv/wesense-fw
    file_server
}
```

A sensor that is offline gets the update when it reconnects. Delete the file from your server once the sensor reports success.

### Check the result

The sensor reports on `<its topic>/status/command`. New firmware runs on trial first: it must stay connected to MQTT for a minute and find every sensor the old firmware found, within 10 minutes. Otherwise the sensor goes back to the old firmware.

| Message | What to do |
|---|---|
| passed its trial | Nothing, you are done |
| rolled back | Find out what failed over USB, or check your WiFi and broker were up, then send it again |
| signed for a different device | Check `OTA_TOPIC` |
| battery too low or unreadable | Charge it; the limit is 3.7 V |
| Download failed | Check the folder, its login and its certificate |

How the protections work is described in [Firmware Update Design](/architecture/firmware-updates).

## Update Frequency

There's no fixed update schedule. Check the [firmware repository](https://github.com/wesense-earth/wesense-sensor-firmware) for new releases. Updates typically include new sensor support, bug fixes, and protocol improvements. The firmware will never update itself automatically — you're always in control of when to update.
