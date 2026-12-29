# Owner Keys

::: warning Who can command a sensor
**A board with an owner key obeys its owner and nobody else: not the station it reports to, and not anyone holding an MQTT password. A board without one takes no commands over the network from anyone.** Either can be set up over USB.
:::

A board sends its readings whether or not it has an owner. An owner key only decides who may command it.

## The two keys

You make one **owner key**: a long random secret that you keep. The web flasher makes it, or you paste in the one you already have. Your browser calculates a **public key** from it, and only that public key is put on the board, over the USB cable. The owner key is never sent anywhere or stored by any station. It cannot be worked out from the public key.

It works like an SSH key: the public half can sit anywhere, and only the holder of the private half can act. One owner key covers all your boards. There is no account.

The flasher can save it to a file, and both the flasher and My sensors can load it from one. To keep it away from web pages altogether, [make and use a key yourself](#making-and-using-a-key-without-this-site).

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
    M->>S: the board's owner note
    S->>S: check the signature against the note
    S->>M: publish to <board topic>/signed
    M->>B: deliver (held while the board sleeps)
    B->>B: check signature and that it is new
    B->>M: reply on <board topic>/status/command
    M->>S: reply
    S->>Y: reply, or a ticket to ask for it by
```

[My sensors](/getting-started/managing-your-sensor#my-sensors) signs each command in your browser and hands the station only the command and its signature.

If you ask it to remember a key, the browser stores it in a form that can sign commands but cannot be read back or copied. Anyone using that browser, and any script served from the same site as the page, can command your boards with it until you press **Forget**.

The board obeys a command only if:

- the signature was made with its owner's key,
- it was signed for this board, so it is no use on another,
- it is newer than the last command the board obeyed, so nobody can send it again,
- it was signed within ten minutes of the board's clock. A board that has not set its clock from the internet or GPS obeys nothing until it has.

The signatures are Ed25519, the scheme [reading signatures](/architecture/data-integrity) use. The two are separate: a reading's signature is added by the ingester and says nothing about who owns the sensor.

## Two checks, two purposes

| Where | Checks | Protects |
|---|---|---|
| The board | the signature, against the key put on it over USB | **the board**: what it will do |
| The station | the signature, against the key in the board's owner note | **the replies**: who is told the answer |

Only the board's check decides what a board does, and it trusts nothing a station or broker says. A reply is not signed, so the station has its own check on who gets one.

## Which replies the station passes on

1. **The sender must be the owner.** The station takes the board's MAC from its topic, reads the owner note or notes for that MAC, and requires the command's signature to verify against one of them. Otherwise nothing is published and nothing is listened for.
2. **A command is taken once, and only while fresh.** A signed command crosses the broker where others can see it. The station refuses one it has taken before, one signed more than ten minutes from its own clock and one signed before it started, so watching the broker does not let someone send it again to collect its answer.
3. **The reply must come from the board's own reply topic,** `<board topic>/status/command`. A message on any other topic, or a retained one, is not a reply.
4. **The reply must name the command.** Replies are matched by command name (a refusal is named `refused`), so two of the same command outstanding at once get the same answer.
5. **Only the ticket collects a late reply.** The ticket is random, is given only to the sender over HTTPS and never goes over the broker.

## Sleeping boards

A WiFi board with `deep_sleep=1` is offline between readings. The station publishes each command as a retained message on the board's `signed` topic, so the broker hands it over when the board next connects and subscribes. This works with any broker login. The board wakes every 5 minutes, inside the 10 minutes a command stays valid.

The message carries a 6 minute expiry, and the station clears it as soon as the board answers. A topic holds one retained message, so the station takes one command at a time for each board and refuses another while one is waiting. A board that sees the same command twice does not run it twice: it obeys only a command newer than the last one it obeyed.

The station answers the request after at most 15 seconds. If the board has not replied, the answer is `{"reply": null, "ticket": "..."}`, and the station keeps listening for 6 minutes. `POST /api/owner/reply` with `{"ticket": "..."}` returns `{"reply", "waiting", "at"}`, and a reply can be collected for an hour. These are held in memory, so restarting the station forgets them.

My sensors shows when the board last sent readings and roughly when to look again, and keeps a timed log of commands and replies under each board. The log is saved in the browser for remembered keys only, and **Forget** removes it.

## What protects you, and what does not

Protected against:

- strangers, including anyone using the [public login](/getting-started/firmware-configuration#public-login),
- the operator of a station you report to, who can block your commands but cannot make one your board will obey,
- someone who records a command and sends it again.

Not protected against:

- **Someone who gets your owner key.**
- **Someone holding the board.** Anything on it can be changed over USB.
- **A forged owner note, for replies.** On a station with the public login on, anyone using that login can publish an owner note for your board with their own key, then ask the station for the same command. The board ignores their command, but the station can show them its reply to yours, which may include the board's location. The station cannot tell the two notes apart. With the public login off, only those with your broker passwords can do this.
- **A tampered signing page.** You type your key into a web page, so use one you trust. The page is published with the flasher from the [firmware repository](https://github.com/wesense-earth/wesense-sensor-firmware/tree/main/web).
- **Whoever signs your firmware updates.** An update over the air replaces the program and leaves your settings and owner key in place, but the new program could change them. A station's operator cannot sign official releases. [Automatic updates](/getting-started/firmware-update) are off unless you turn them on, and you can require your own signature instead.

Commands and replies are not encrypted from others who can use the same broker: anyone with the public login can watch them arrive, though they cannot make their own. So passwords are never set by a command; change them over USB.

## What a station does

The station keeps no list of owners and no secrets for them; commands and replies it is waiting on are held in memory only. A board with an owner key publishes a retained note, `wesense/own/<public key>/<board MAC>`, holding its topic, name and firmware version. That note is how My sensors lists your boards on a station.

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

## Making and using a key without this site

You do not have to give a private key to any web page. Make an Ed25519 key pair on your own computer, put the public key on the board, and sign commands with the script below. It needs OpenSSL 3, `curl` and `jq`. The `openssl` that comes with macOS is not OpenSSL 3; `brew install openssl` provides it.

**1. Make the key.** `owner.pem` is your private key: keep it safe and private.

```bash
openssl genpkey -algorithm ed25519 -out owner.pem
```

**2. Print the public key,** 64 hex digits:

```bash
openssl pkey -in owner.pem -pubout -outform DER | tail -c 32 | od -An -v -tx1 | tr -d ' \n'
```

**3. Put the public key on the board** over USB, either in the web flasher's **Owner's public key** setting (under **Remote access and your own update server**), or in any serial terminal at 115200 baud:

```
wesense set owner_key=<public key>
wesense reboot
```

**4. Send commands.** Save this as `owner-command.sh`, in the folder with `owner.pem`:

```bash
#!/bin/sh
# Sends one command to your board: owner-command.sh <station> <board topic> <command> [value]
# Needs OpenSSL 3, curl and jq. The private key, owner.pem, is read here and goes nowhere.
set -eu
station=$1 topic=$2 command=$3 value=${4:-}
# The board's MAC is the ID at the end of its topic with the bytes reversed (and fffe dropped).
mac=$(printf %s "${topic##*_}" | fold -w2 | awk '{mac = $0 mac} END {print mac}' | sed 's/^\(......\)fffe\(......\)$/\1\2/')
body="$(date +%s)000 $command $value"
message=$(mktemp)
trap 'rm -f "$message"' EXIT
printf 'wesense-command\n%s\n%s' "$mac" "$body" > "$message"
signature=$(openssl pkeyutl -sign -inkey owner.pem -rawin -in "$message" | od -An -v -tx1 | tr -d ' \n')
jq -n --arg topic "$topic" --arg message "$signature $body" '{topic: $topic, message: $message}' |
  curl -sS -H 'Content-Type: application/json' --data-binary @- "$station/api/owner/command"
echo
```

```bash
sh owner-command.sh https://map.wesense.earth wesense/v2/wifi/nz/auk/office_1c20d962f8b8 system/status
```

The board's topic appears in its serial output each time it publishes. The script prints the board's reply, or a `ticket` if it has not answered within 15 seconds; collect it with:

```bash
curl -sS -H 'Content-Type: application/json' -d '{"ticket":"<ticket>"}' https://map.wesense.earth/api/owner/reply
```

 Send no more than one command a second: each must be newer than the last.

My sensors works only with keys in its own format, so use this script for a key made this way. If you run the station, you can publish the signed line to `<board topic>/signed` with your own MQTT client instead.
