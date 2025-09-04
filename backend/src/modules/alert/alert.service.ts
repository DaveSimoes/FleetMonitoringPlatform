import { Injectable } from '@nestjs/common';

interface Alert {
  id: string;
  vesselId: string;
  type: string;
  message: string;
  timestamp: number;
}

@Injectable()
export class AlertService {
  private alerts: Alert[] = [
    { id: 'a1', vesselId: '1', type: 'RouteDeviation', message: 'Vessel deviated from planned route.', timestamp: Date.now() }
  ];

  findAll(): Alert[] {
    return this.alerts;
  }

  create(alert: Alert): Alert {
    this.alerts.push(alert);
    return alert;
  }
}