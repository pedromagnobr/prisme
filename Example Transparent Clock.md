# Clock model

Place this note in your vault and keep the name **Example Transparent Clock.md**, used by the reference below.

The clock shows no hover hints. The name of the insert button remains in the ribbon.

```transparent-clock
profile: main
adjustment: 0ms
format: 24h
timezone: UTC-03:00
lines: true
```

## Same profile

The clock below uses the configuration of the profile `main`. Change the format of the model to `12h` to see both follow the change.

```transparent-clock
profile: [[Example Transparent Clock]].profile.main
adjustment: 0ms
format: 24h
timezone: UTC-03:00
```

## Independent local time

Without the timezone field, this clock follows the time zone of the device. `none` keeps its configuration independent of the others.

```transparent-clock
profile: none
adjustment: 0ms
format: 12h
```

## Without lines

```transparent-clock
profile: none
format: 24h
lines: false
```

## Display adjustment

This clock shows one second more than the UTC-03:00 time, without changing the time of the device.

```transparent-clock
profile: none
adjustment: +1000ms
format: 24h
timezone: UTC-03:00
```
