import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthenticatedRequest, AuthGuard } from 'src/auth/auth.guard';
import { TicketService } from './ticket.service';
import { ChangeableTicketCreationArgs } from 'src/util/types/ticket.types';

@UseGuards(AuthGuard)
@Controller('ticket')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  async createTicket(
    @Body() body: ChangeableTicketCreationArgs,
    @Req() req: AuthenticatedRequest,
  ) {
    return await this.ticketService.createTicket(body, req.user);
  }
}
