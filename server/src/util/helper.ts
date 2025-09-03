import * as fs from 'fs';

export function getEnvFilePath(): string {
  // Default to `.env` if NODE_ENV is not defined
  const env = process.env.NODE_ENV || '';
  switch (env) {
    case 'development':
      return '.env.development';
    case 'test':
      return '.env.test';
    default:
      return '.env'; // Fallback to the default `.env` file
  }
}

export function readFileAsFileObject(
  filePath: string,
  filename: string,
  type = 'application/octet-stream',
) {
  const buffer = fs.readFileSync(filePath);
  return new File([buffer], filename, { type });
}

const permissionKeys = [
  'createContracts',
  'createTemplates',
  'deleteContracts',
  'editTemplates',
  'editUnconfirmedContracts',
  'registerCancellation',
  'registerConfirmation',
  'registerSignature',
  'viewContractDetails',
  'viewContractOverview',
  'viewInvoices',
  'viewSite',
  'viewTemplates',
  'viewPrices',
  'viewMonthlyTotal',
] as const;

export function formatTimestamp(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}`;
}

const crypto = require('crypto');

export function generatePassword(length = 16) {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
}
