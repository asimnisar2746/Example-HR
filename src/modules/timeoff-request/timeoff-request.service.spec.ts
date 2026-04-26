import { Test, TestingModule } from '@nestjs/testing';
import { TimeOffRequestService } from './timeoff-request.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TimeOffRequest } from './timeoff-request.entity';
import { Repository } from 'typeorm';
import { HcmService } from '../hcm/hcm.service';
import { RequestStatus } from '../../common/enums/request-status.enum';

describe('TimeOffRequestService', () => {
  let service: TimeOffRequestService;
  let repo: Repository<TimeOffRequest>;
  let hcmService: HcmService;

  const mockRepo = {
    create: jest.fn(),
    save: jest.fn(),
  };

  const mockHcm = {
    getBalance: jest.fn(),
    deductLeave: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TimeOffRequestService,
        {
          provide: getRepositoryToken(TimeOffRequest),
          useValue: mockRepo,
        },
        {
          provide: HcmService,
          useValue: mockHcm,
        },
      ],
    }).compile();

    service = module.get<TimeOffRequestService>(TimeOffRequestService);
    repo = module.get(getRepositoryToken(TimeOffRequest));
    hcmService = module.get(HcmService);
  });

  it('should approve request when balance is enough', async () => {
    const dto = { employeeId: 'emp_1', locationId: 'loc_1', daysRequested: 2 };

    mockRepo.create.mockReturnValue({ ...dto });
    mockRepo.save.mockImplementation((data) => Promise.resolve(data));
    mockHcm.getBalance.mockResolvedValue({ balance: 10 });
    mockHcm.deductLeave.mockResolvedValue({});

    const result = await service.createRequest(dto);

    expect(result.status).toBe(RequestStatus.APPROVED);
  });

  it('should reject request if balance is insufficient', async () => {
    const dto = { employeeId: 'emp_1', locationId: 'loc_1', daysRequested: 20 };

    mockRepo.create.mockReturnValue({ ...dto });
    mockRepo.save.mockImplementation((data) => Promise.resolve(data));
    mockHcm.getBalance.mockResolvedValue({ balance: 5 });

    const result = await service.createRequest(dto);

    expect(result.status).toBe(RequestStatus.REJECTED);
  });

  it('should fail when HCM throws error', async () => {
    const dto = { employeeId: 'emp_1', locationId: 'loc_1', daysRequested: 2 };

    mockRepo.create.mockReturnValue({ ...dto });
    mockRepo.save.mockImplementation((data) => Promise.resolve(data));
    mockHcm.getBalance.mockRejectedValue(new Error('HCM down'));

    const result = await service.createRequest(dto);

    expect(result.status).toBe(RequestStatus.FAILED);
  });
});