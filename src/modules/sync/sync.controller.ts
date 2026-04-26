import { Controller, Post, Body } from '@nestjs/common';
import { SyncService } from './sync.service';

@Controller('sync')
export class SyncController {
  constructor(private service: SyncService) {}

  @Post('batch')
  syncBatch(@Body() payload: any[]) {
    return this.service.syncBatch(payload);
  }
}
