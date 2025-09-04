import { Controller, Get, Post, Body } from '@nestjs/common';
import { AlertService } from './alert.service';

@Controller('alerts')
export class AlertController {
  constructor(private readonly alertService: AlertService) {}

  @Get()
  getAll() {
    return this.alertService.findAll();
  }

  @Post()
  create(@Body() alert: any) {
    return this.alertService.create(alert);
  }
}