import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import { invitationEmail } from './invitation-email';

@Injectable()
export class MailService {
  constructor(private readonly configService: ConfigService) {}

  async sendClientInvitation(
    email: string,
    name: string,
    invitationUrl: string,
  ): Promise<void> {
    const host = this.configService.get<string>('EMAIL_HOST');
    const from = this.configService.get<string>('MAIL_FROM');
    if (!host || !from) {
      throw new ServiceUnavailableException(
        'Invitation email is not configured',
      );
    }

    const port = Number(this.configService.get<string>('EMAIL_PORT') ?? 587);
    const user = this.configService.get<string>('EMAIL_USER');
    const pass = this.configService.get<string>('EMAIL_PW');
    const transporter = nodemailer.createTransport({
      host,
      port,
      auth: { user, pass },
      secure: false,
    });

    try {
      await transporter.sendMail({
        from,
        to: email,
        ...invitationEmail('client', name, invitationUrl),
      });
    } catch (error) {
      console.error('Error sending client invitation email:', error);
      throw new ServiceUnavailableException('Could not send invitation email');
    }
  }

  async sendCoworkerInvitation(
    email: string,
    name: string,
    invitationUrl: string,
  ): Promise<void> {
    const host = this.configService.get<string>('EMAIL_HOST');
    const from = this.configService.get<string>('MAIL_FROM');
    if (!host || !from) {
      throw new ServiceUnavailableException(
        'Invitation email is not configured',
      );
    }

    const port = Number(this.configService.get<string>('EMAIL_PORT') ?? 587);
    const user = this.configService.get<string>('EMAIL_USER');
    const pass = this.configService.get<string>('EMAIL_PW');
    const transporter = nodemailer.createTransport({
      host,
      port,
      auth: {
        user,
        pass,
      },
      secure: false,
    });

    try {
      await transporter.sendMail({
        from,
        to: email,
        ...invitationEmail('coworker', name, invitationUrl),
      });
    } catch (error) {
      console.error('Error sending invitation email:', error);
      throw new ServiceUnavailableException('Could not send invitation email');
    }
  }
}
