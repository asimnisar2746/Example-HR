import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { TimeOffRequest } from './timeoff-request.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { HcmService } from '../hcm/hcm.service';
import { RequestStatus } from '../../common/enums/request-status.enum';

@Injectable()
export class TimeOffRequestService {
  constructor(
    @InjectRepository(TimeOffRequest)
    private readonly repo: Repository<TimeOffRequest>,
    private hcmService: HcmService,
  ) {}

  async createRequest(dto: any) {
    const request: TimeOffRequest = this.repo.create({
      employeeId: dto.employeeId,
      locationId: dto.locationId,
      daysRequested: dto.daysRequested,
      status: RequestStatus.VALIDATING,
    });

    const saved = await this.repo.save(request);

    try {
      const balance = await this.hcmService.getBalance(
        dto.employeeId,
        dto.locationId,
      );

      if (balance.balance < dto.daysRequested) {
        saved.status = RequestStatus.REJECTED;
        return this.repo.save(saved);
      }

      await this.hcmService.deductLeave(
        dto.employeeId,
        dto.locationId,
        dto.daysRequested,
      );

      saved.status = RequestStatus.APPROVED;
      return this.repo.save(saved);
    } catch (err) {
      saved.status = RequestStatus.FAILED;
      return this.repo.save(saved);
    }
  }

  private async retry(fn: () => Promise<any>, retries = 3, delay = 500) {
    let lastError;

    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (err) {
        lastError = err;
        await new Promise((res) => setTimeout(res, delay));
      }
    }

    throw lastError;
  }
}
