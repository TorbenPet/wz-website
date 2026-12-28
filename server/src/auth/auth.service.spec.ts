import { AuthService } from './auth.service';

describe('AuthService password hashing', () => {
  const service = Object.create(AuthService.prototype) as AuthService;

  it('verifies a password against its salted scrypt hash', async () => {
    const password = 'correct horse battery staple';
    const hash = await service['hashPassword'](password);

    expect(hash).toMatch(/^scrypt\$32768\$/);
    await expect(service['verifyPassword'](password, hash)).resolves.toBe(true);
    await expect(
      service['verifyPassword']('incorrect password', hash),
    ).resolves.toBe(false);
  });

  it('rejects malformed or unsupported password hashes', async () => {
    await expect(
      service['verifyPassword']('password', 'not-a-password-hash'),
    ).resolves.toBe(false);
  });
});
