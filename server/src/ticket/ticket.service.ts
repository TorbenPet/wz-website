import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthPayload } from 'src/auth/auth.guard';
import {
  ChangeableTicketCreationArgs,
  TicketCreationArgs,
  TicketStatus,
} from 'src/util/types/ticket.types';

@Injectable()
export class TicketService {
  constructor(private readonly configService: ConfigService) {}

  async createTicket(props: ChangeableTicketCreationArgs, user: AuthPayload) {
    const vertrag_keyword_id = this.configService.get('VERTRAG_KEYWORD_ID');
    const nodeEnv = this.configService.get('NODE_ENV');
    console.log('nodeEnv: ', nodeEnv);
    const isDemo = this.configService.get('DEMO') === 'true';
    const isDev = nodeEnv === 'development' || nodeEnv === 'test' || isDemo;
    const ticket_secret = this.configService.get('TICKET_SECRET');
    const ticket_server_url = isDev
      ? this.configService.get('DEV_TICKET_SERVER_URL')
      : this.configService.get('TICKET_SERVER_URL');

    if (!ticket_server_url) {
      throw new Error('Ticket server URL is not configured');
    }

    if (!ticket_secret) {
      throw new Error('Ticket secret is not configured');
    }

    const ticketProps: TicketCreationArgs = {
      ...props,
      creatorId: user.userId,
      currentStatus: TicketStatus.Offen,
      keywords: [+vertrag_keyword_id],
    };

    let body = JSON.stringify({
      query: `
      mutation CreateTicket($title: String!, $visibility: Visibility!, $message: String!, $currentStatus: TicketStatus!, $ticketType: TicketType!, $creatorId: Int!, $responsibleId: Int!, $targetId: Int!, $priorityId: Int!, $followerIds: [Int!]!, $keywords: [Int]) {
        createTicket(title: $title, visibility: $visibility, message: $message, currentStatus: $currentStatus, ticketType: $ticketType, creatorId: $creatorId, responsibleId: $responsibleId, targetId: $targetId, priorityId: $priorityId, followerIds: $followerIds, keywords: $keywords) {
          id
        }
      }
      `,
      variables: ticketProps,
    });

    const res = await fetch(ticket_server_url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        dev: ticket_secret,
      },
      body: body,
    });

    if (!res.ok) throw new Error('TicketCreation failed');
    return await res.json();
  }
}
