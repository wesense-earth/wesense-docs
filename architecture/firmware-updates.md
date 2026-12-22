# Firmware Update Design

How a WeSense sensor accepts new firmware without a cable. For the steps to follow, see [Firmware Updates](/getting-started/firmware-update#updating-over-the-air).

## Goals

- Run only firmware built by the sensor's owner.
- Never leave a sensor unreachable because of a bad update.
- No central update server. Each owner holds their own key and hosts their own files.

The last point follows the project's [principles](/architecture/): WeSense cannot push code to anyone's sensor.

## Two Transports, One Signature

```mermaid
flowchart LR
    T["tools/ota.py<br/>build + sign"]
    T -->|"push: ArduinoOTA, LAN"| D["Sensor"]
    T -->|"scp"| W["Owner's HTTPS folder"]
    T -->|"retained signed command"| B["MQTT broker"]
    B --> D
    D -->|"HTTPS + login"| W
    D --> S["Spare app slot"]
```

Both paths verify an ECDSA P-256 signature over the whole image, using the ESP32 Arduino core's `Update` library. The public key is compiled into the running firmware. The private key stays on the owner's computer.

Push uses the core's `ArduinoOTA` with a password and the signature check installed.

## The Pull Command

Published retained to `<device topic>/command/system/update`:

```
target|build|size|sha256|url|signature
```

| Field | Purpose |
|---|---|
| `target` | The device's topic prefix, which includes its MAC address. Another sensor's update is refused |
| `build` | Unix time of signing. Must be newer than the last update, so replays and downgrades are refused |
| `size`, `sha256` | The exact file expected |
| `url` | Must be `https://` |
| `signature` | ECDSA over the five fields before it |

The image signature alone would not be enough: any image you had ever signed, for any of your sensors, would pass it. The signed command ties one file to one device at one time. Someone able to publish to the broker can still send commands, but cannot forge one the sensor will act on.

```mermaid
sequenceDiagram
    participant O as Owner
    participant W as HTTPS folder
    participant B as MQTT broker
    participant D as Sensor
    O->>W: upload signed image
    O->>W: check it is refused without a login
    O->>B: retained signed command
    B->>D: command
    D->>D: verify signature, target, build, slot size, battery
    D->>W: GET with login
    W-->>D: image
    D->>D: check size, SHA-256, image signature
    D->>D: restart on trial
    D->>B: result on status/command
```

## Trial and Rollback

The flash holds two app slots. An update is written to the spare one, so the running firmware is never overwritten.

```mermaid
stateDiagram-v2
    [*] --> Running
    Running --> Writing: update accepted
    Writing --> Running: a check fails
    Writing --> Trial: verified, restart
    Trial --> Running: passes, new firmware kept
    Trial --> RolledBack: restart, crash, hang or 10 min elapsed
    RolledBack --> Running: previous firmware boots
```

The firmware overrides the Arduino core's `verifyRollbackLater()`, which would otherwise accept a new image as soon as it boots. While on trial:

- A timer started first thing in `setup()` restarts the sensor after 10 minutes. The bootloader treats any restart during a trial as a failure.
- To pass, MQTT must stay connected for 60 seconds, with every sensor detected by the old firmware detected again.
- No further update is accepted, so the only known good image is safe.

## Other Guards

| Guard | Rule |
|---|---|
| Battery | No update below 3.7 V when battery monitoring is on |
| Retries | Three downloads per pull command, so a retained command cannot loop |
| Watchdog | Fed while data arrives; a stalled transfer is abandoned |
| Passwords | Build fails if the OTA passwords are empty or placeholders |
| Upload | Tool checks the server answers 401 without a login; file is mode `640` |

## Limits

- Images contain the WiFi and MQTT passwords, because settings are compiled in.
- A broker or WiFi outage during a trial rolls back good firmware.
- Rollback does not undo changes new firmware made to saved settings or calibration.
- The bootloader and partition table change only over USB.
- Signing does not protect a sensor someone can physically open: passwords can be read from flash.
- Deep-sleep and LoRaWAN-only nodes are not supported. At about 200 bytes a downlink and 10 downlinks a day on The Things Network, a 1.6 MB image would take over two years.

## Where the Code Is

In `wesense-sensor-firmware`:

| File | Contents |
|---|---|
| `ota_update.h` | Device side: both transports, trial and rollback |
| `ota_manifest.h` | Command parsing and acceptance rules |
| `tools/ota.py` | Key generation, build, sign, push and pull |
| `tests/ota.sh` | Host test for signing, parsing and refusal rules |
| `build_opt.h` | Turns on signature support in the core |
