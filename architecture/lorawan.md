# LoRaWAN

A LoRaWAN sensor sends the same readings as a WiFi sensor, over radio to The Things Network (TTN), which passes them to a station over HTTPS. This page describes what happens on the way. For the settings, see [Configure Your Sensor](/getting-started/firmware-configuration#lorawan).

```mermaid
flowchart LR
    S[Sensor] -- radio --> G[LoRaWAN gateway]
    G --> T[The Things Network]
    T -- "webhook with password" --> I[WeSense ingester]
    I --> B[Storage broker]
    B --> C[(ClickHouse)]
```

## Joining

A sensor joins once and keeps its session. With automatic speed it starts joining at SF9 and tries one step slower after each attempt that fails. The join counter is stored on the board, so a restart or power cut does not repeat a number the network has already seen.

## What is sent

| Port | Message | Contents | When |
|---|---|---|---|
| 1 | Readings | Sensor ID, the time the readings were taken, the readings | Every 5 minutes |
| 2 | Details | Position, name, notes, board type, firmware version | After joining, then periodically |

- A set of readings too big for one packet at the current speed goes out as several packets. Each carries the sensor ID and the same timestamp, so each stands on its own: a lost packet loses only its own readings, and nothing has to be reassembled.
- The details are sent separately because they rarely change. The ingester keeps them for 3 days and adds them to each reading. A reading from a sensor whose details have not yet arrived has no position.
- At slow speeds, long notes are left out so that the position still fits.

## Speed

A higher spreading factor (SF) reaches further, takes longer on air and holds fewer bytes. The sensor either adjusts it automatically, following the network, or keeps the speed you set. Each region limits which speeds can carry data, listed under [LoRaWAN speed](/getting-started/firmware-configuration#lorawan-speed). Where the law limits airtime, as in Europe, a slow sensor sends less often.

The speed, signal strength and signal-to-noise ratio that TTN reports for each uplink are stored with the reading and shown in the sensor's popup on the map.

## Commands and updates

A sensor takes no commands and no firmware updates over LoRaWAN. The Things Network can queue a small message for a device and deliver it after the device next transmits (10 a day on the free service), but the firmware does not act on these, and a firmware image is far too large to send this way. A board that also has WiFi takes commands and updates over WiFi; otherwise update it over USB.

Running your own gateway does not change this: it carries the radio traffic, while the device belongs to whoever owns the application it is registered in.

## The webhook

TTN delivers to `/ttn/uplink` on the ingester. The address is public, so every request must carry the station's password, sent as HTTP basic authentication; anything else is refused. A station with [owner logins](/getting-started/firmware-configuration#owning-your-boards) also accepts an [owner's webhook login](/getting-started/managing-your-sensor#lorawan), for that owner's boards only. To set it up, see [Receiving LoRaWAN through The Things Network](/station-operators/operate-a-station#receiving-lorawan-through-the-things-network).
