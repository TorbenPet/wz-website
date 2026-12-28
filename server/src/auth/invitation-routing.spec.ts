import { ConfigService } from '@nestjs/config';
import { getConnectionToken, getModelToken } from '@nestjs/sequelize';
import { Test } from '@nestjs/testing';
import { Address, Client, Coworker, LoginData } from 'src/db';
import AccountInvitation from 'src/db/objects/Auth/accountInvitation.entity';
import AuthSession from 'src/db/objects/Auth/authSession.entity';
import { AuthService, AuthUser } from './auth.service';
import { MailService } from './mail.service';

describe('invitation routing', () => {
  const body = {
    email: 'person@example.test',
    name: 'Alex',
    street: 'Example 1',
    zip: '12345',
    city: 'Example',
    country: 'DE',
  };
  const creator: AuthUser = {
    accountType: 'coworker',
    loginDataId: 1,
    profileId: 1,
    email: 'team@example.test',
    displayName: 'Team',
  };

  it.each([
    ['client', 'https://example.test/kundenportal'],
    ['coworker', 'https://example.test/kundenportal/'],
  ] as const)(
    'sends a prefixed German %s invitation link',
    async (type, appUrl) => {
      const mail = {
        sendClientInvitation: jest.fn().mockResolvedValue(undefined),
        sendCoworkerInvitation: jest.fn().mockResolvedValue(undefined),
      };
      const transaction = { LOCK: { UPDATE: 'UPDATE' } };
      const module = await Test.createTestingModule({
        providers: [
          AuthService,
          {
            provide: ConfigService,
            useValue: new ConfigService({ APP_URL: appUrl }),
          },
          { provide: MailService, useValue: mail },
          {
            provide: getConnectionToken(),
            useValue: {
              transaction: (
                callback: (tx: typeof transaction) => Promise<void>,
              ) => callback(transaction),
            },
          },
          {
            provide: getModelToken(LoginData),
            useValue: {
              findOne: jest.fn().mockResolvedValue(null),
              create: jest.fn().mockResolvedValue({ id: 1 }),
            },
          },
          {
            provide: getModelToken(Address),
            useValue: { create: jest.fn().mockResolvedValue({ id: 1 }) },
          },
          {
            provide: getModelToken(Client),
            useValue: { create: jest.fn().mockResolvedValue({ id: 1 }) },
          },
          {
            provide: getModelToken(Coworker),
            useValue: { create: jest.fn().mockResolvedValue({ id: 1 }) },
          },
          {
            provide: getModelToken(AccountInvitation),
            useValue: { destroy: jest.fn(), create: jest.fn() },
          },
          { provide: getModelToken(AuthSession), useValue: {} },
        ],
      }).compile();
      const service = module.get(AuthService);

      if (type === 'client') {
        await service.createClientInvitation(body, creator);
      } else {
        await service.createCoworkerInvitation(body, creator);
      }

      const sender =
        type === 'client'
          ? mail.sendClientInvitation
          : mail.sendCoworkerInvitation;
      expect(sender).toHaveBeenCalledWith(
        body.email,
        body.name,
        expect.stringMatching(
          /^https:\/\/example\.test\/kundenportal\/einladung-annehmen#token=.+$/,
        ),
      );
      await module.close();
    },
  );
});
