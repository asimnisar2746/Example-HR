import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LeaveBalance } from '../leave-balance/leave-balance.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SyncService {
  constructor(
    @InjectRepository(LeaveBalance)
    private repo: Repository<LeaveBalance>,
  ) {}

  async syncBatch(balances: any[]) {
    for (const b of balances) {
      await this.repo.save({
        employeeId: b.employeeId,
        locationId: b.locationId,
        balance: b.balance,
        lastSyncedAt: new Date(),
      });
    }

    return { status: 'SYNCED' };
  }
}
