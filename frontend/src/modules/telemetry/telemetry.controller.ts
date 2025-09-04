import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';

@Controller('telemetry')
export class TelemetryController {
  constructor(private readonly telemetryService: TelemetryService) {}

  @Post()
  ingest(@Body() data: any) {
    this.telemetryService.ingest(data);
    return { status: 'success' };
  }

  @Get()
  getByVessel(@Query('vesselId') vesselId: string) {
    return this.telemetryService.getByVesselId(vesselId);
  }
}