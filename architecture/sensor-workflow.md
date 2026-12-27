# Sensor Workflow

## Sensor Startup Sequence

1. **Settings:** The sensor reads its [settings](/getting-started/firmware-configuration) from flash. A board that is not set up waits for them over USB.
2. **Sensors:** It probes its buses and records which sensors are fitted.
3. **Connect:** It joins WiFi, sets its clock, and connects to the MQTT broker named in `mqtt_server` (`mqtt.wesense.earth`, or a station of your own), or joins LoRaWAN.
4. **Publish:** Every five minutes all measurements go out in one v2 protobuf message, which the ingester signs (about 35 bytes of metadata and 7 bytes per sensor):

   ```
   wesense/v2/wifi/nz/auk/office_301274c0e8fc
   ```

A LoRaWAN sensor sends the same readings over radio, splitting them over several packets when the signal calls for a slow speed; see [LoRaWAN](/architecture/lorawan). Message fields are described in [Topic Structure](/architecture/topic-structure).

5. **Commands:** A WiFi sensor listens for [MQTT commands](/getting-started/managing-your-sensor) under its own topic.
