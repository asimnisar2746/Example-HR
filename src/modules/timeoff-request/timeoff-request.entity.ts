import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { RequestStatus } from '../../common/enums/request-status.enum';

@Entity()
export class TimeOffRequest {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  employeeId!: string;

  @Column()
  locationId!: string;

  @Column()
  daysRequested!: number;

  @Column({ type: 'text' })
  status!: RequestStatus;
}
