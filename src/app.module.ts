import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeOffRequestModule } from './modules/timeoff-request/timeoff-request.module';
import { LeaveBalance } from './modules/leave-balance/leave-balance.entity';
import { TimeOffRequest } from './modules/timeoff-request/timeoff-request.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [LeaveBalance, TimeOffRequest],
      synchronize: true,
    }),

    TimeOffRequestModule,
  ],
})
export class AppModule {}
