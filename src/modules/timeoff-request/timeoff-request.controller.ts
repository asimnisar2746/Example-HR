import { Controller, Post, Body } from '@nestjs/common';
import { TimeOffRequestService } from './timeoff-request.service';
import { CreateRequestDto } from './dto/create-request.dto';

@Controller('requests')
export class TimeOffRequestController {
  constructor(private service: TimeOffRequestService) {}

  @Post()
  create(@Body() body: CreateRequestDto) {
    return this.service.createRequest(body);
  }
}
