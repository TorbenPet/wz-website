import { STORAGE_SCHEMA } from 'src/modules/Files/StorageSchema';
import { ClientDocumentType } from 'src/util/types/types';

export const getFileDirFromClientDocType = (
  documentType: ClientDocumentType,
): string => {
  switch (documentType) {
    case ClientDocumentType.SECURITY_DETAILS:
      return STORAGE_SCHEMA.client.$clientId$.securityDetails.base;
    case ClientDocumentType.SITE_PLAN:
      return STORAGE_SCHEMA.client.$clientId$.sitePlans.base;
  }
};
