# Firmware Update Design

How a WeSense sensor accepts new firmware without a cable. For the steps to follow, see [Firmware Updates](/getting-started/firmware-update).

## Goals

- The owner decides whether a sensor updates at all. The default is never.
- Run only firmware signed by the publisher the owner chose.
- Never leave a sensor unreachable because of a bad update.
- No secrets in any image, so every board of a type runs the same file.

## Who is trusted

| Owner's choice | Downloads from | Signature required |
|---|---|---|
| `update_mode=0` | nowhere | |
| Official | GitHub releases of `wesense-sensor-firmware` | WeSense release key, built into the firmware |
| `update_own=1` | the owner's HTTPS folder | the owner's key, stored on the board |

The release private key is held by the maintainer, not by GitHub. Someone who controls the repository or the download cannot produce firmware a sensor will accept.

## Flow

```mermaid
sequenceDiagram
    participant B as MQTT broker
    participant D as Sensor
    participant S as Release folder (HTTPS)
    B->>D: signed system/update ("check now")
    D->>S: manifest-<board>.txt
    S-->>D: board|build|size|sha256|file|signature
    D->>D: verify signature, board, newer build, size, battery
    D->>S: the image
    S-->>D: signed image
    D->>D: check size, SHA-256, image signature
    D->>D: restart on trial
    D->>B: result on status/command
```

In automatic mode the sensor starts the same flow on a daily timer.

`build` is the commit time of the release. Only a higher number is installed, so an old release cannot be replayed to downgrade a sensor, and the signed `board` field stops an image built for another chip. Both signatures are ECDSA P-256; the image signature is checked by the ESP32 Arduino core's `Update` library.

Only the sensor's [owner](/architecture/owner-keys) can send the command, and it carries no data: it can do no more than make the sensor check early.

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

A release that fails its trial is not tried again on that board.

## Other Guards

| Guard | Rule |
|---|---|
| Battery | No update below 3.7 V when battery monitoring is on |
| Retries | Three downloads per release |
| Watchdog | Fed while data arrives; a stalled transfer is abandoned |
| Push | Available only when the owner sets both a key and a password |

## Limits

- A broker or WiFi outage during a trial rolls back good firmware.
- A push accepts any build signed with your key, older ones included.
- Rollback does not undo changes new firmware made to saved settings or calibration.
- The bootloader and partition table change only over USB.
- WiFi and MQTT passwords are stored unencrypted on the board. Someone who can physically open a sensor can read them.
- Losing the release key means boards can only be moved to a new key by USB.
- Deep-sleep and LoRaWAN-only nodes are not supported.

## Where the Code Is

In `wesense-sensor-firmware`:

| File | Contents |
|---|---|
| `src/ota_update.h` | Device side: checking, downloading, push, trial and rollback |
| `src/ota_manifest.h` | Release list parsing and acceptance rules |
| `src/update_key.h` | Public half of the release key |
| `tools/release.py` | Keys, signing, publishing and push |
| `.github/workflows/release.yml` | Builds a tag into a draft release |
| `tests/ota.sh` | Host test for signing, parsing and refusal rules |
