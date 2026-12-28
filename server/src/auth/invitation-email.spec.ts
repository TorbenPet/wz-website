import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import { invitationEmail } from './invitation-email';
import { MailService } from './mail.service';

describe('invitation emails', () => {
  const url = 'https://portal.example.test/accept-invitation#token=test-token';

  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['client', 'Kundenportal', 'sendClientInvitation'],
    ['coworker', 'Mitarbeiterportal', 'sendCoworkerInvitation'],
  ] as const)(
    'sends a branded %s invitation in HTML and plain text',
    async (accountType, portal, method) => {
      const transport = nodemailer.createTransport({ jsonTransport: true });
      const sendMail = jest.spyOn(transport, 'sendMail');
      jest.spyOn(nodemailer, 'createTransport').mockReturnValue(transport);
      const service = new MailService(
        new ConfigService({
          EMAIL_HOST: 'localhost',
          MAIL_FROM: 'team@example.test',
        }),
      );

      await service[method]('person@example.test', 'Alex', url);

      const expected = invitationEmail(accountType, 'Alex', url);
      expect(sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          from: 'team@example.test',
          to: 'person@example.test',
          subject: `Ihre Einladung zum WZ ${portal}`,
          text: expected.text,
          html: expected.html,
        }),
      );
      expect(expected.text).toContain(url);
      expect(expected.text).toContain('24 Stunden');
      expect(expected.html).toContain(`href="${url}"`);
      expect(expected.html).toContain(`Einladung zum ${portal}`);
      expect(expected.html).toContain(
        'src="https://wz-sbk.de/kundenportal/public/logo-trans.png"',
      );
    },
  );

  it('escapes the recipient name and link in HTML but preserves the plain-text link', () => {
    const unsafeUrl =
      'https://portal.example.test/accept-invitation?a=1&b="2"#token=test';
    const email = invitationEmail('client', '<Alex & Co>', unsafeUrl);

    expect(email.html).toContain('&lt;Alex &amp; Co&gt;');
    expect(email.html).toContain(
      'href="https://portal.example.test/accept-invitation?a=1&amp;b=&quot;2&quot;#token=test"',
    );
    expect(email.html).not.toContain('<Alex & Co>');
    expect(email.text).toContain(unsafeUrl);
  });
});
