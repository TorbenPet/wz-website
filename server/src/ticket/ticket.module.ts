import { Module } from '@nestjs/common';
import { AuthModule } from 'src/auth/auth.module';
import { TicketController } from './ticket.controller';
import { TicketService } from './ticket.service';

@Module({
  imports: [AuthModule],
  exports: [TicketService],

  controllers: [TicketController],
  providers: [TicketService],
})
export class TicketModule {}
