# Owner Keys

::: warning Who can command a sensor
**A board with an owner key obeys its owner and nobody else: not the station it reports to, and not anyone holding an MQTT password. A board without one takes no commands over the network from anyone.** Either can be set up over USB.
:::

A board sends its readings whether or not it has an owner. An owner key only decides who may command it.

## The two keys

You make one **owner key**: a long random secret that you keep. The web flasher makes it, or you paste in the one you already have. Your browser calculates a **public key** from it, and only that public key is put on the board, over the USB cable. The owner key is never sent anywhere or stored by any station. It cannot be worked out from the public key.

It works like an SSH key: the public half can sit anywhere, and only the holder of the private half can act. One owner key covers all your boards. There is no account.

Keep it safe. It cannot be recovered. If you lose it, connect each board by USB and put a new one on it.

## Sending a command

```mermaid
sequenceDiagram
    participant Y as Your browser (My sensors)
    participant S as Station map server
    participant M as MQTT broker
    participant B as Your board
    Y->>Y: sign the command with your owner key
    Y->>S: command and signature
    S->>M: publish to <board topic>/signed
    M->>B: deliver
    B->>B: check signature and that it is new
    B->>M: reply on <board topic>/status/command
    M->>S: reply
    S->>Y: reply
```

[My sensors](/getting-started/managing-your-sensor#my-sensors) signs each command in your browser and hands the station only the command and its signature.

The board obeys a command only if:

- the signature was made with its owner's key,
- it was signed for this board, so it is no use on another,
- it is newer than the last command the board obeyed, so nobody can send it again,
- it was signed within ten minutes of the board's clock. A board that has not set its clock from the internet or GPS obeys nothing until it has.

The signatures are Ed25519, the scheme [reading signatures](/architecture/data-integrity) use. The two are separate: a reading's signature is added by the ingester and says nothing about who owns the sensor.

## What protects you, and what does not

Protected against:

- strangers, including anyone using the [public login](/getting-started/firmware-configuration#public-login),
- the operator of a station you report to, who can block your commands but cannot make one your board will obey,
- someone who records a command and sends it again.

Not protected against:

- **Someone who gets your owner key.**
- **Someone holding the board.** Anything on it can be changed over USB.
- **A tampered signing page.** You type your key into a web page, so use one you trust. The page is published with the flasher from the [firmware repository](https://github.com/wesense-earth/wesense-sensor-firmware/tree/main/web).
- **Whoever signs your firmware updates.** An update over the air replaces the program and leaves your settings and owner key in place, but the new program could change them. A station's operator cannot sign official releases. [Automatic updates](/getting-started/firmware-update) are off unless you turn them on, and you can require your own signature instead.

Commands and replies are not encrypted from others who can use the same broker: anyone with the public login can watch them arrive, though they cannot make their own. So passwords are never set by a command; change them over USB.

## What a station does

The station keeps no list of owners and no secrets for them. A board with an owner key publishes a retained note, `wesense/own/<public key>/<board MAC>`, holding its topic, name and firmware version. That note is how My sensors lists your boards on a station.

A broker needs only ordinary rules for the public login, so any MQTT broker can do this:

| The public login may | Topic |
|---|---|
| publish readings | `wesense/v2/wifi/{country}/{subdivision}/{device}` |
| publish replies | `wesense/v2/wifi/{country}/{subdivision}/{device}/status/command` |
| publish owner notes | `wesense/own/{public key}/{MAC}` |
| receive signed commands | `wesense/v2/wifi/{country}/{subdivision}/{device}/signed` |

It cannot publish commands or read anything else.

## The message

`<board topic>/signed` carries one line:

```
<signature, 128 hex digits> <time in milliseconds> <command> <value>
```

The signature covers `wesense-command`, the board's MAC and the rest of the line, each on its own line: `wesense-command\n<mac>\n<time> <command> <value>`. The Ed25519 private key's 32-byte seed is SHA-256 of `wesense-owner-key\n` followed by the owner key in lower case without dashes or spaces.
