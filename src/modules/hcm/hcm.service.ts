import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class HcmService {
  private baseUrl = 'http://localhost:4000';

  async getBalance(employeeId: string, locationId: string) {
    const res = await axios.get(`${this.baseUrl}/hcm/balance`, {
      params: { employeeId, locationId },
    });

    return res.data;
  }

  async deductLeave(employeeId: string, locationId: string, days: number) {
    const res = await axios.post(`${this.baseUrl}/hcm/deduct`, {
      employeeId,
      locationId,
      days,
    });

    return res.data;
  }
}
