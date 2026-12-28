export const STORAGE_SCHEMA = {
  base: '../../wz-storage/',
  coworker: {
    base: '../../wz-storage/coworker',
    $coworkerId$: {
      base: '../../wz-storage/coworker/$coworkerId$',
      qualifications: {
        base: '../../wz-storage/coworker/$coworkerId$/qualifications',
      },
    },
  },
  client: {
    base: '../../wz-storage/client',
    $clientId$: {
      base: '../../wz-storage/client/$clientId$',
      serviceReports: {
        base: '../../wz-storage/client/$clientId$/serviceReport',
      },
      sitePlans: {
        base: '../../wz-storage/client/$clientId$/sitePlans',
      },
      securityDetails: {
        base: '../../wz-storage/client/$clientId$/securityDetails',
      },
    },
  },
} as const;

type PlaceholderNames<Path extends string> =
  Path extends `${string}$${infer Name}$${infer Rest}`
    ? Name | PlaceholderNames<Rest>
    : never;

export function getStorageDir<const Path extends string>(
  pathTemplate: Path,
  variables: Record<PlaceholderNames<Path>, string | number>,
): string {
  return pathTemplate.replace(
    /\$([A-Za-z][A-Za-z0-9]*)\$/g,
    (_match, name: string) => {
      if (!Object.hasOwn(variables, name)) {
        throw new Error(`Missing required storage variable: ${name}`);
      }

      const value = String(variables[name as PlaceholderNames<Path>]);
      if (!value || value === '.' || value === '..' || /[\\/]/.test(value)) {
        throw new Error(`Invalid value for storage variable: ${name}`);
      }

      return value;
    },
  );
}
