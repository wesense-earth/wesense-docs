# MQTT Ports and Encryption

A station's broker (EMQX) is reached in two ways: by sensors, through ports opened on the machine, and by the station's own services, over Docker's private network.

```mermaid
flowchart LR
    S[Sensors outside your network] -->|TCP 8883, encrypted| F[Your firewall]
    F --> P2
    L[Sensors on your network] -->|TCP 8883, encrypted| P2
    L -.->|TCP 1883, unencrypted| P1
    subgraph H[Station machine]
        P2[port 8883] --> E[EMQX]
        P1[port 1883] --> E
        A[Ingesters, Respiro and other services] -->|emqx:1883, Docker network| E
    end
```

The broker is reached directly. No reverse proxy or tunnel sits in front of MQTT: Docker passes the port on the machine to the EMQX container, and EMQX handles the encryption itself.

## Ports on the machine

| `.env` setting | Default | What it is | Forward it on your firewall? |
|---|---|---|---|
| `PORT_MQTT` | 1883 | **Insecure**: unencrypted MQTT | No |
| `PORT_MQTT_TLS` | 8883 | **Secure**: MQTT over TLS, when `TLS_MQTT_ENABLED=true` | Yes, for sensors outside your network |
| `PORT_MQTT_WSS` | 8084 | MQTT over secure WebSocket, when `TLS_WS_ENABLED=true` | Only if a browser client needs it |

The EMQX admin dashboard (18083) is not for the internet either.

## The station's own services

`MQTT_HOST` (default `emqx`) and `MQTT_PORT` (default `1883`) say how the station's services reach the broker. This traffic stays on Docker's private network on the one machine. These two settings change nothing about what sensors connect to; change them only to use a broker elsewhere, as the `contributor` profile does.

`TLS_ENABLED` is a separate setting for [TLS between services](/architecture/data-integrity#transport-security), using certificates the station makes itself. Sensors never see those.

## Where the certificate comes from

With `tls` in `COMPOSE_PROFILES`, the `certbot` container on the station gets a certificate from Let's Encrypt for `TLS_DOMAIN`.

1. It proves that you control the domain by adding a DNS record through the Cloudflare API, using `CLOUDFLARE_API_TOKEN`. No web port has to be open.
2. It writes the certificate and key to `data/certs/mqtt/`, which the EMQX container mounts read-only.
3. It checks every 12 hours whether the certificate is due for renewal, and writes a renewed one to the same files. EMQX notices the changed files within a few minutes and uses them for new connections, without a restart.

Sensors verify the certificate against the Let's Encrypt root built into the firmware, and connect by the domain name on the certificate. On your own network that name has to resolve to the station's local address, or your router has to route it back in.

A station with no domain can use a [self-signed certificate](/station-operators/operate-a-station#self-signed-lan-only) instead.

## Logins

The port decides whether the connection is encrypted; the login decides what it may do. See [Operate a Station](/station-operators/operate-a-station#mqtt-authentication-optional) for the logins and [Owner Keys](/architecture/owner-keys) for how commands to a board are protected.
