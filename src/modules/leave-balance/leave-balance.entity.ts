import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class LeaveBalance {
  @PrimaryColumn()
  employeeId: string;

  @PrimaryColumn()
  locationId: string;

  @Column()
  balance: number;

  @Column({ nullable: true })
  lastSyncedAt: Date;
}
