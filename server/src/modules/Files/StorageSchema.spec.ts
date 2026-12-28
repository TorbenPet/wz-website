import { describe, expect, it } from '@jest/globals';
import { getStoragePath, STORAGE_SCHEMA } from './StorageSchema';

describe('getStoragePath', () => {
  it('resolves schema segments and required variables', () => {
    expect(
      getStoragePath(STORAGE_SCHEMA.client.$clientId$.serviceReports.base, { clientId: 42 }),
    ).toBe('client/42/serviceReport');
  });

  it('rejects a missing required variable', () => {
    expect(() =>
      getStoragePath(
        STORAGE_SCHEMA.client.$clientId$.serviceReports.base,
        {} as { clientId: string },
      ),
    ).toThrow('Missing required storage variable: clientId');
  });

  it('rejects variable values that would create additional path segments', () => {
    expect(() =>
      getStoragePath(STORAGE_SCHEMA.client.$clientId$.serviceReports.base, { clientId: '../other' }),
    ).toThrow('Invalid value for storage variable: clientId');
  });
});
