import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeOffRequest } from './timeoff-request.entity';
import { TimeOffRequestService } from './timeoff-request.service';
import { TimeOffRequestController } from './timeoff-request.controller';
import { HcmModule } from '../hcm/hcm.module';

@Module({
  imports: [TypeOrmModule.forFeature([TimeOffRequest]), HcmModule],
  controllers: [TimeOffRequestController],
  providers: [TimeOffRequestService],
})
export class TimeOffRequestModule {}
