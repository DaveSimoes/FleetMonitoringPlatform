import { Injectable } from '@nestjs/common';

interface Telemetry {
  vesselId: string;
  timestamp: number;
  speed: number;
  fuel: number;
  location: { lat: number; lng: number };
}

@Injectable()
export class TelemetryService {
  private telemetryData: Telemetry[] = [];

  ingest(data: Telemetry) {
    this.telemetryData.push(data);
    // Simulate Kafka streaming (replace with actual Kafka producer)
    console.log('Telemetry streamed:', data);
  }

  getByVesselId(vesselId: string): Telemetry[] {
    return this.telemetryData.filter(t => t.vesselId === vesselId);
  }
}