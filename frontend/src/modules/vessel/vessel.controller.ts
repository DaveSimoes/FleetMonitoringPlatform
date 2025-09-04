import { Controller, Get, Param } from '@nestjs/common';
import { VesselService } from './vessel.service';

@Controller('vessels')
export class VesselController {
  constructor(private readonly vesselService: VesselService) {}

  @Get()
  getAll() {
    return this.vesselService.findAll();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.vesselService.findById(id);
  }
}