# Firmware Updates

A WeSense sensor keeps the firmware it has until you change it. You can update it by USB, or let it fetch new releases over WiFi.

Settings and calibration are stored on the board and survive updates.

Each reading carries the firmware version of the sensor that sent it, and the `system/status` command replies with it.

## By USB

Open the [web flasher](https://wesense.earth/flasher/), select your device and the new version, press **Flash**, leave **Erase everything first** unticked and press **Flash now**.

## Over the air

Choose with the `update_mode` setting:

| `update_mode` | Behaviour |
|---|---|
| `1` (default) | Looks for a new release when you send the command |
| `2` | Also checks by itself, five minutes after starting and then daily |
| `0` | Never updates over the air |

`system/update_mode` with `daily` or `manual` switches between `2` and `1` as often as you like, and `system/status` shows which is set. `0` can only be set, and undone, over USB.

The command is `system/update`, sent from [My sensors](/getting-started/managing-your-sensor#my-sensors), so it needs an [owner key](/getting-started/firmware-configuration#owning-your-boards) on the board. It only means "check now": it cannot choose what gets installed.

Releases are downloaded from GitHub and must be signed with the WeSense release key. Updating means trusting WeSense to publish firmware for your sensor. If you would rather not, set `update_mode=0`, or use your own server.

The sensor needs WiFi and MQTT on. A sensor that sleeps between readings updates while it is awake, and with automatic updates on it checks once a day. LoRaWAN-only sensors update by USB: firmware is far too big to send over LoRa.

## Your own server

Set `update_own=1`, `update_url` to your HTTPS folder and `update_key` to your public key. The sensor then accepts only firmware signed by you. The [tools and steps](https://github.com/wesense-earth/wesense-sensor-firmware/blob/main/UPDATES.md) are in the firmware repository, including pushing a build straight to a sensor on your network.

## The result

The sensor reports on `<sensor topic>/status/command`. New firmware runs on trial first: it must stay connected to MQTT for a minute and find every sensor the old firmware found, within 10 minutes. Otherwise the sensor returns to the old firmware and skips that release.

| Message | What to do |
|---|---|
| Installing build … | Wait; the sensor restarts when the download finishes |
| passed its trial | Nothing |
| rolled back | The message says how long the new firmware ran, whether it reached MQTT, any sensor it did not find and what ended it: `crash`, `watchdog`, `brownout (power dipped)`, `restart by the firmware` (including the 10-minute limit) or `power cycle`. `system/status` repeats it until an update passes |
| Updates are off | Set `update_mode` to `1` or `2` over USB |
| battery too low | Charge it; the limit is 3.7 V. A sensor that no longer has a battery: send `mains` to [`system/power`](/getting-started/managing-your-sensor) |
| Could not read the release list, Download failed | The message gives the connection error. Check the sensor's internet access, or your server |
| signature is wrong | Check `update_key` matches the key you signed with |

How the protections work is described in [Firmware Update Design](/architecture/firmware-updates).
