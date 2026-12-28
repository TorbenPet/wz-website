import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Address, Client, Coworker, LoginData } from 'src/db';
import AccountInvitation from 'src/db/objects/Auth/accountInvitation.entity';
import AuthSession from 'src/db/objects/Auth/authSession.entity';
import { Op, Sequelize, Transaction } from 'sequelize';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import {
  AcceptInvitationDto,
  CreateClientInvitationDto,
  CreateCoworkerInvitationDto,
  LoginDto,
} from './auth.dto';
import { MailService } from './mail.service';
import type { Request } from 'express';

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const INVITATION_TTL_MS = 24 * 60 * 60 * 1000;
const PASSWORD_KEY_LENGTH = 64;
const SCRYPT_COST = 32768;

export type AuthUser = {
  loginDataId: number;
  accountType: 'coworker' | 'client';
  profileId: number;
  email: string;
  displayName: string;
};

export interface AuthenticatedRequest extends Request {
  cookies: Record<string, string | undefined>;
  user: AuthUser;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(LoginData)
    private readonly loginDataModel: typeof LoginData,
    @InjectModel(Address)
    private readonly addressModel: typeof Address,
    @InjectModel(Coworker)
    private readonly coworkerModel: typeof Coworker,
    @InjectModel(Client)
    private readonly clientModel: typeof Client,
    @InjectModel(AccountInvitation)
    private readonly invitationModel: typeof AccountInvitation,
    @InjectModel(AuthSession)
    private readonly sessionModel: typeof AuthSession,
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async bootstrapCoworker(
    body: CreateCoworkerInvitationDto,
    suppliedToken?: string,
  ) {
    const expectedToken = this.configService.get<string>(
      'INITIAL_COWORKER_SETUP_TOKEN',
    );
    if (
      !expectedToken ||
      !suppliedToken ||
      !this.safeEqual(expectedToken, suppliedToken)
    ) {
      throw new ForbiddenException('Initial coworker setup is unavailable');
    }

    const email = body.email.trim().toLowerCase();
    const existing = await this.loginDataModel.findOne({
      where: { username: email },
      include: [this.coworkerModel],
    });
    const coworkerCount = await this.coworkerModel.count();
    const canResendFirstInvite =
      existing &&
      !existing.hash &&
      !existing.isActive &&
      Boolean(existing.coworker);

    if (coworkerCount > 0 && !canResendFirstInvite) {
      throw new ForbiddenException(
        'Initial coworker setup has already been used',
      );
    }

    return this.issueCoworkerInvitation(body, null);
  }

  async createCoworkerInvitation(
    body: CreateCoworkerInvitationDto,
    creator: AuthUser,
  ) {
    if (creator.accountType !== 'coworker') {
      throw new ForbiddenException('Only coworkers can invite coworkers');
    }
    return this.issueCoworkerInvitation(body, creator.loginDataId);
  }

  async createClientInvitation(
    body: CreateClientInvitationDto,
    creator: AuthUser,
  ) {
    if (creator.accountType !== 'coworker') {
      throw new ForbiddenException('Only coworkers can invite clients');
    }
    return this.issueClientInvitation(body, creator.loginDataId);
  }

  async acceptInvitation(body: AcceptInvitationDto) {
    const tokenHash = this.hashToken(body.token);
    const rawSessionToken = this.createToken();
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

    const user = await this.sequelize.transaction(async (transaction) => {
      const invitation = await this.invitationModel.findOne({
        where: {
          tokenHash,
          usedAt: null,
          expiresAt: { [Op.gt]: new Date() },
        },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!invitation) {
        throw new UnauthorizedException('Invitation is invalid or expired');
      }

      const loginData = await this.loginDataModel.findByPk(
        invitation.loginDataId,
        { transaction, lock: transaction.LOCK.UPDATE },
      );
      if (!loginData || loginData.hash || loginData.isActive) {
        throw new UnauthorizedException('Invitation is invalid or expired');
      }
      const passwordHash = await this.hashPassword(body.password);
      await loginData.update(
        { hash: passwordHash, isActive: true, lastLogin: new Date() },
        { transaction },
      );
      await invitation.update({ usedAt: new Date() }, { transaction });
      await this.createSession(
        loginData.id,
        rawSessionToken,
        expiresAt,
        transaction,
      );

      if (invitation.accountType === 'coworker') {
        const coworker = await this.coworkerModel.findOne({
          where: { loginDataId: loginData.id },
          transaction,
          lock: transaction.LOCK.UPDATE,
        });
        if (!coworker) {
          throw new UnauthorizedException('Invitation is invalid or expired');
        }
        await coworker.update({ isActive: true }, { transaction });
        const address = await this.addressModel.findByPk(coworker.addressId, {
          transaction,
        });
        if (!address) {
          throw new UnauthorizedException('Invitation is invalid or expired');
        }
        coworker.setDataValue('address', address);
        loginData.setDataValue('coworker', coworker);
        loginData.setDataValue('client', undefined);
      } else {
        const client = await this.clientModel.findOne({
          where: { loginDataId: loginData.id },
          transaction,
          lock: transaction.LOCK.UPDATE,
        });
        if (!client) {
          throw new UnauthorizedException('Invitation is invalid or expired');
        }
        const address = await this.addressModel.findByPk(client.addressId, {
          transaction,
        });
        if (!address) {
          throw new UnauthorizedException('Invitation is invalid or expired');
        }
        client.setDataValue('address', address);
        loginData.setDataValue('client', client);
        loginData.setDataValue('coworker', undefined);
      }
      return this.toAuthUser(loginData);
    });

    if (!user)
      throw new UnauthorizedException('Invitation is invalid or expired');
    return { user, token: rawSessionToken, expiresAt };
  }

  async login(body: LoginDto) {
    const email = body.email.trim().toLowerCase();
    const loginData = await this.loginDataModel.findOne({
      where: { username: email },
      include: [
        { model: this.coworkerModel, include: [this.addressModel] },
        { model: this.clientModel, include: [this.addressModel] },
      ],
    });

    if (!loginData?.hash) {
      await this.hashPassword(body.password);
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await this.verifyPassword(
      body.password,
      loginData.hash,
    );
    const user = this.toAuthUser(loginData);
    if (!passwordMatches || !loginData.isActive || !user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = this.createToken();
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    await this.sequelize.transaction(async (transaction) => {
      await this.createSession(loginData.id, token, expiresAt, transaction);
      await loginData.update({ lastLogin: new Date() }, { transaction });
    });

    return { user, token, expiresAt };
  }

  async getSessionUser(token: string): Promise<AuthUser | null> {
    const session = await this.sessionModel.findOne({
      where: {
        tokenHash: this.hashToken(token),
        expiresAt: { [Op.gt]: new Date() },
      },
      include: [
        {
          model: this.loginDataModel,
          include: [
            { model: this.coworkerModel, include: [this.addressModel] },
            { model: this.clientModel, include: [this.addressModel] },
          ],
        },
      ],
    });

    if (!session?.loginData?.isActive) return null;
    return this.toAuthUser(session.loginData);
  }

  async logout(token?: string): Promise<void> {
    if (!token) return;
    await this.sessionModel.destroy({
      where: { tokenHash: this.hashToken(token) },
    });
  }

  private async issueClientInvitation(
    body: CreateClientInvitationDto,
    creatorLoginDataId: number,
  ) {
    const appUrl = this.configService
      .get<string>('APP_URL')
      ?.replace(/\/$/, '');
    if (!appUrl)
      throw new Error('APP_URL must be configured to send invitations');

    const email = body.email.trim().toLowerCase();
    const rawToken = this.createToken();
    const expiresAt = new Date(Date.now() + INVITATION_TTL_MS);

    await this.sequelize.transaction(async (transaction) => {
      let loginData = await this.loginDataModel.findOne({
        where: { username: email },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      let client = loginData
        ? await this.clientModel.findOne({
            where: { loginDataId: loginData.id },
            transaction,
            lock: transaction.LOCK.UPDATE,
          })
        : null;

      if (loginData && (loginData.hash || loginData.isActive || !client)) {
        throw new ConflictException('An account already uses this email');
      }

      if (!loginData) {
        loginData = await this.loginDataModel.create(
          { username: email, hash: null, isActive: false },
          { transaction },
        );
        const address = await this.addressModel.create(
          {
            name: body.name.trim(),
            name2: body.name2?.trim() ?? '',
            email,
            street: body.street.trim(),
            zip: body.zip.trim(),
            city: body.city.trim(),
            country: body.country.trim(),
            phoneNumber: body.phoneNumber?.trim() ?? '',
          },
          { transaction },
        );
        client = await this.clientModel.create(
          { addressId: address.id, loginDataId: loginData.id },
          { transaction },
        );
      } else {
        const address = await this.addressModel.findByPk(client!.addressId, {
          transaction,
          lock: transaction.LOCK.UPDATE,
        });
        if (!address)
          throw new ConflictException('Client profile is incomplete');
        await address.update(
          {
            name: body.name.trim(),
            name2: body.name2?.trim() ?? '',
            email,
            street: body.street.trim(),
            zip: body.zip.trim(),
            city: body.city.trim(),
            country: body.country.trim(),
            phoneNumber: body.phoneNumber?.trim() ?? '',
          },
          { transaction },
        );
      }

      await this.invitationModel.destroy({
        where: { loginDataId: loginData.id, usedAt: null },
        transaction,
      });
      await this.invitationModel.create(
        {
          loginDataId: loginData.id,
          tokenHash: this.hashToken(rawToken),
          accountType: 'client',
          expiresAt,
          usedAt: null,
          createdByLoginDataId: creatorLoginDataId,
        },
        { transaction },
      );
    });

    const invitationUrl = `${appUrl}/einladung-annehmen#token=${encodeURIComponent(rawToken)}`;
    await this.mailService.sendClientInvitation(
      email,
      body.name,
      invitationUrl,
    );

    return { message: 'Client invitation sent', email, expiresAt };
  }

  private async issueCoworkerInvitation(
    body: CreateCoworkerInvitationDto,
    creatorLoginDataId: number | null,
  ) {
    const appUrl = this.configService
      .get<string>('APP_URL')
      ?.replace(/\/$/, '');
    if (!appUrl)
      throw new Error('APP_URL must be configured to send invitations');

    const email = body.email.trim().toLowerCase();
    const rawToken = this.createToken();
    const expiresAt = new Date(Date.now() + INVITATION_TTL_MS);

    await this.sequelize.transaction(async (transaction) => {
      let loginData = await this.loginDataModel.findOne({
        where: { username: email },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      let coworker = loginData
        ? await this.coworkerModel.findOne({
            where: { loginDataId: loginData.id },
            transaction,
            lock: transaction.LOCK.UPDATE,
          })
        : null;

      if (loginData && (loginData.hash || loginData.isActive || !coworker)) {
        throw new ConflictException('An account already uses this email');
      }

      if (!loginData) {
        loginData = await this.loginDataModel.create(
          { username: email, hash: null, isActive: false },
          { transaction },
        );
        const address = await this.addressModel.create(
          {
            name: body.name.trim(),
            email,
            street: body.street.trim(),
            zip: body.zip.trim(),
            city: body.city.trim(),
            country: body.country.trim(),
            phoneNumber: body.phoneNumber?.trim() ?? '',
          },
          { transaction },
        );
        coworker = await this.coworkerModel.create(
          {
            addressId: address.id,
            loginDataId: loginData.id,
            isActive: false,
          },
          { transaction },
        );
      } else {
        const address = await this.addressModel.findByPk(coworker!.addressId, {
          transaction,
          lock: transaction.LOCK.UPDATE,
        });
        if (!address)
          throw new ConflictException('Coworker profile is incomplete');
        await address.update(
          {
            name: body.name.trim(),
            email,
            street: body.street.trim(),
            zip: body.zip.trim(),
            city: body.city.trim(),
            country: body.country.trim(),
            phoneNumber: body.phoneNumber?.trim() ?? '',
          },
          { transaction },
        );
      }

      await this.invitationModel.destroy({
        where: { loginDataId: loginData.id, usedAt: null },
        transaction,
      });
      await this.invitationModel.create(
        {
          loginDataId: loginData.id,
          tokenHash: this.hashToken(rawToken),
          accountType: 'coworker',
          expiresAt,
          usedAt: null,
          createdByLoginDataId: creatorLoginDataId,
        },
        { transaction },
      );
    });

    const invitationUrl = `${appUrl}/einladung-annehmen#token=${encodeURIComponent(rawToken)}`;
    await this.mailService.sendCoworkerInvitation(
      email,
      body.name,
      invitationUrl,
    );

    return { message: 'Coworker invitation sent', email, expiresAt };
  }

  private async createSession(
    loginDataId: number,
    rawToken: string,
    expiresAt: Date,
    transaction: Transaction,
  ) {
    await this.sessionModel.create(
      {
        loginDataId,
        tokenHash: this.hashToken(rawToken),
        expiresAt,
      },
      { transaction },
    );
  }

  private toAuthUser(loginData: LoginData): AuthUser | null {
    const coworker = loginData.coworker;
    const client = loginData.client;
    if (Boolean(coworker) === Boolean(client)) return null;
    if (coworker && !coworker.isActive) return null;

    const profile = coworker ?? client!;
    return {
      loginDataId: loginData.id,
      accountType: coworker ? 'coworker' : 'client',
      profileId: profile.id,
      email: loginData.username,
      displayName: profile.address?.name ?? '',
    };
  }

  private createToken(): string {
    return randomBytes(32).toString('base64url');
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private safeEqual(expected: string, supplied: string): boolean {
    const expectedBuffer = Buffer.from(expected);
    const suppliedBuffer = Buffer.from(supplied);
    return (
      expectedBuffer.length === suppliedBuffer.length &&
      timingSafeEqual(expectedBuffer, suppliedBuffer)
    );
  }

  private async hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16);
    const derivedKey = await this.deriveKey(password, salt);
    return `scrypt$${SCRYPT_COST}$${salt.toString('hex')}$${derivedKey.toString('hex')}`;
  }

  private async verifyPassword(
    password: string,
    storedHash: string,
  ): Promise<boolean> {
    const [algorithm, costText, saltHex, keyHex] = storedHash.split('$');
    if (
      algorithm !== 'scrypt' ||
      Number(costText) !== SCRYPT_COST ||
      !/^[0-9a-f]{32}$/i.test(saltHex ?? '') ||
      !/^[0-9a-f]{128}$/i.test(keyHex ?? '')
    ) {
      return false;
    }

    const expected = Buffer.from(keyHex, 'hex');
    const actual = await this.deriveKey(password, Buffer.from(saltHex, 'hex'));
    return timingSafeEqual(expected, actual);
  }

  private deriveKey(password: string, salt: Buffer): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      scrypt(
        password,
        salt,
        PASSWORD_KEY_LENGTH,
        { N: SCRYPT_COST, r: 8, p: 1, maxmem: 64 * 1024 * 1024 },
        (error, derivedKey) => {
          if (error) reject(error);
          else resolve(derivedKey);
        },
      );
    });
  }
}
