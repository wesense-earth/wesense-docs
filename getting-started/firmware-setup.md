# Firmware Setup

Put the WeSense firmware on a board. You need the board, a USB data cable and a computer.

## Web flasher

1. Connect the board by USB.
2. Open the [WeSense web flasher](https://wesense.earth/flasher/) on a computer, in a browser that supports Web Serial: Brave, Firefox (version 151 or newer), Edge, Opera or Chrome. Apple Safari, and browsers on iPhone and iPad, cannot talk to USB devices. [Full list of compatible browsers](https://caniuse.com/web-serial).
3. **Select device**, then **Select firmware** (production, beta or alpha), then **Flash** and **Flash now**, and pick the board's port. Unplug other boards first: they can look identical in that list.
4. When the board has started, the page shows its settings. Fill them in and save. To change them later, press **Connect to the board**. See [Firmware Configuration](/getting-started/firmware-configuration).

The page remembers what you type and fills it in for your next board. Passwords are remembered only if you tick the box, and **Save to a file** keeps a copy you can load later.

## If the port does not appear

- Try another USB cable: some carry power only.
- On C3, C6 and S3 boards, hold the **BOOT** button while plugging in.
- Boards with a separate USB-serial chip may need the [CP210x driver](https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers).

## Flashing with another tool

Each [release](https://github.com/wesense-earth/wesense-sensor-firmware/releases) has a `wesense-<board>-factory.bin` for `esp32`, `esp32s3`, `esp32c3` and `esp32c6`. Write it to address `0x0`, for example with [esptool](https://docs.espressif.com/projects/esptool/):

```bash
esptool --chip esp32c6 write-flash 0x0 wesense-esp32c6-factory.bin
```

The factory image covers the whole start of flash, so it also clears the board's settings.

| Board | Image |
|---|---|
| ESP32 DevKit / WROOM-32, T-Beam v0.7 and v1.x | `esp32` |
| ESP32-S3 DevKit, T-Beam T3 S3 v1.2, RAK3312 WisBlock | `esp32s3` |
| ESP32-C3 | `esp32c3` |
| ESP32-C5 DevKit | `esp32c5` |
| ESP32-C6, DFRobot Beetle ESP32-C6, WeSense solar node | `esp32c6` |

## Building from source

Only needed to change the firmware. It uses [PlatformIO](https://platformio.org/), which downloads the compiler and the exact library versions for you:

```bash
git clone https://github.com/wesense-earth/wesense-sensor-firmware
cd wesense-sensor-firmware
pio run -e esp32c6 -t upload
pio device monitor
```
