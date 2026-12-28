# Owner Logins

An owner login lets you say which boards are yours, without an account. A board with one sends readings only as itself and takes commands only from you.

It is an ordinary MQTT user name and password. It is separate from [reading signatures](/architecture/data-integrity), which the ingester adds to every reading whoever sent it.

## The key and the logins made from it

You make one **owner key**: 32 random characters, on the map's [My sensors](/getting-started/managing-your-sensor#my-sensors) page or in the [web flasher](/getting-started/firmware-configuration#owning-your-boards). Nothing registers it. Everything else is calculated from it with HMAC-SHA256, which cannot be run backwards.

| Login | User name | Password | Who holds it |
|---|---|---|---|
| Board | `own-<owner ID>-<board MAC>` | HMAC of your key and that MAC | The board |
| You | `owner-<owner ID>` | Your owner key | You |
| Your LoRaWAN webhook | `owner-<owner ID>` | HMAC of your key and the word `webhook` | The Things Network |

The owner ID is the first 16 hex digits of an HMAC of your key. It is not secret. A board never holds your key, so a lost board gives away only its own login.

## The broker holds no accounts for them

Making a key or flashing a board creates nothing on any server. The web flasher or My sensors calculates the board's login and writes it into the board's settings, the same two settings that hold any MQTT login.

When the board connects, the broker asks the **claims service** over HTTP whether to let it in. The claims service is a small program of WeSense's own, beside the broker. It keeps one row per claimed board in a SQLite file, `data/claims/claims.db`: the board's MAC, the owner ID and a salted hash of the password. The broker's own user database holds only the station's login and the public one.

## What happens when a board connects

```mermaid
sequenceDiagram
    participant B as Board
    participant M as MQTT broker
    participant C as claims service
    B->>M: connect as own-<owner>-<mac>
    M->>C: is this login allowed?
    alt board is unclaimed, and new or approved
        C->>C: keep a salted hash of the password
        C-->>M: allow
    else claimed with this login
        C-->>M: allow
    else anything else
        C-->>M: deny
    end
    B->>M: publish a reading
    M->>C: may this login use this topic?
    C-->>M: allow only for the board's own topics
```

The first login for a board **claims** it, and the claim does not expire. A board already on the map is claimed only after the station's operator approves it, because its ID is visible to everyone.

## Giving a board its login

Over USB, the web flasher writes the login into the board's MQTT settings.

Over the network, My sensors publishes `system/login` to the board, using a login that can already command it. The board accepts only a login made for its own MAC, tries it against the broker, and keeps it only if the broker accepts it. Otherwise it carries on with the login it had.

## Releasing a board

Release a board to hand it to someone else, or to stop owning it. Press **Release** on it in My sensors; a board heard only over LoRaWAN is released there by its hardware address. Its past readings stay on the map.

The next owner login that connects with the board claims it, with no approval from the operator. Release it just before you hand it over: until someone claims it, anyone who knows its ID can.

A released board that keeps your login stops being heard once the broker's cached permission runs out, within an hour. If it restarts before then, or before someone else claims it, it becomes yours again. A LoRaWAN board still on your webhook is claimed again by its next uplink, so remove it from the webhook first.

Releasing is a publish to `wesense/own/<owner ID>/<board MAC>/release` with your owner login.

## Changing the broker

Claims, and the logins on your boards, do not depend on which broker a station runs. A broker needs to:

- ask an HTTP service whether a login is allowed
- ask it again whether that login may publish or subscribe to a topic

The broker remembers each answer about a topic for an hour, so a board is not asked about at every report. A claim that changes reaches an already connected client within that time.

With EMQX, the settings for this are in `emqx/scripts/init-auth.sh`, `emqx/etc/acl.conf` and `emqx/etc/emqx.conf`, and the claims service answers in EMQX's reply format. Another broker needs its own version of both.

## What each login can do

| Login | Can send | Can read |
|---|---|---|
| Board | Its own readings and status | Commands addressed to it |
| You | Commands to your boards | Your boards' replies and announcements |
| Public | Readings for boards nobody has claimed | Nothing |
| Station's own login (`MQTT_USER`) | Everything | Everything |

## What it does not protect against

- **The station's own login.** It has full access, claimed boards included. Keep it secret and use it for the station's services and administration only.
- **Unclaimed boards.** Anyone using the public login can send readings under the name of a board nobody has claimed.
- **The station's LoRaWAN webhook password.** Uplinks arriving with it are accepted for any board. Keep it secret too.
- **A lost key.** It cannot be recovered. The operator releases the claim and approves the board, and you set it up again with a new key.
- **The map server.** My sensors sends your key to the map server for each request. It is not stored there. To avoid this, use the web flasher and your own MQTT client.
- **Someone holding the board.** Its settings, including its own login, are in its flash memory.

## Where it runs, and how to check it

Each station with [`MQTT_OWNER_LOGINS=true`](/station-operators/operate-a-station#mqtt-authentication-optional) keeps its own claims. The broker asks the claims service about every `own-` and `owner-` login. While the service is down, those logins can do nothing.

The whole rule set is one file, [`claims/claims.py`](https://github.com/wesense-earth/wesense/blob/main/claims/claims.py). [`emqx/tests/owner-logins.sh`](https://github.com/wesense-earth/wesense/blob/main/emqx/tests/owner-logins.sh) starts a real broker and checks them, on every change to the repository.

On your station you can see who has claimed what, and which login each board is connected with:

```bash
docker compose exec claims python /app/claims.py list
docker compose exec emqx emqx ctl clients list
```
