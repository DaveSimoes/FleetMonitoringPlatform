# API Specification

## Vessels

- `GET /api/vessels` — List all vessels
- `POST /api/vessels` — Register new vessel
- `GET /api/vessels/:id` — Get vessel details

## Telemetry

- `POST /api/telemetry` — Submit telemetry data
- `GET /api/telemetry?vesselId=xyz` — Get telemetry for vessel

## Alerts

- `GET /api/alerts` — Fetch active alerts
- `POST /api/alerts` — Create new alert