# Architecture Overview

- **Backend:** Node.js + NestJS REST API, connects MongoDB (vessel data) and PostgreSQL (user, event, alert data), integrates with Kafka for streaming.
- **Frontend:** React.js SPA, fetches data from API, renders dashboards, metrics, and vessel maps.
- **Infrastructure:** Kubernetes for deployment, scaling, and service orchestration.
- **Kafka:** Real-time streaming for telemetry and events.

See deployment manifests in `infra/k8s/`.