export enum UserRole {
  CLIENT = 'client',
  COWORKER = 'coworker',
}

export enum UserPermissions {
  ADMIN = 'admin',
  USER = 'user',
}

export enum ClientDocumentType {
  SITE_PLAN = 'sitePlan',
  SECURITY_DETAILS = 'securityDetails',
}

export enum MissionStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum MissionType {
  SINGLE_REQUEST = 'singleRequest',
  MONITORING = 'monitoring',
}

export enum InventoryMovementType {
  PURCHASE = 'purchase',
  MISSION_USAGE = 'missionUsage',
  CORRECTION = 'correction',
  DAMAGED = 'damaged',
  RETURNED = 'returned',
}

export enum ServiceRequestStatus {
  NEW = 'new',
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REJECTED = 'rejected',
}
