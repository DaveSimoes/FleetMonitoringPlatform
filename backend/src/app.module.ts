import { Module } from '@nestjs/common';
import { VesselModule } from './modules/vessel/vessel.module';
import { TelemetryModule } from './modules/telemetry/telemetry.module';
import { AlertModule } from './modules/alert/alert.module';

@Module({
  imports: [
    VesselModule,
    TelemetryModule,
    AlertModule,
  ],
})
export class AppModule {}es