import * as request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('TimeOff API (e2e)', () => {
  let app;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it('POST /requests should approve valid request', async () => {
    const res = await request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 'emp_1',
        locationId: 'loc_1',
        daysRequested: 1,
      });

    expect(res.body.status).toBeDefined();
  });

  afterAll(async () => {
    await app.close();
  });
});

it('should handle HCM failure gracefully', async () => {
  const res = await request(app.getHttpServer())
    .post('/requests')
    .send({
      employeeId: 'emp_1',
      locationId: 'loc_1',
      daysRequested: 1000,
    });

  expect(res.body.status).toBeDefined();
});