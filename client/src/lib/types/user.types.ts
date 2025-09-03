export type UserAccType = {
  id: number;
  createdAt: any; // You may want to replace `any` with a specific type like `Date` or `string`
  acc: string;
  password: string;
  lastClient: number;
  admin: boolean;
  angestellter: number;
  orderNum: number;
  active: boolean;
  userGroups: UserGroupType[];
  userGroupMember: UserGroupMembersType[];
  permissions: UserPermissionsType;
};

export type UserPermissionsType = {
  id: number;
  userGroupId: number | null;
  userGroup: UserGroupType | null;
  userId: number | null;
  user: UserAccType | null;
  deleteContracts: PermissionType;
  createContracts: PermissionType;
  registerCancellation: PermissionType;
  viewInvoices: PermissionType;
  editTemplates: PermissionType;
  createTemplates: PermissionType;
  viewSite: PermissionType;
  viewContractOverview: PermissionType;
  viewContractDetails: PermissionType;
  registerConfirmation: PermissionType;
  editUnconfirmedContracts: PermissionType;
  viewTemplates: PermissionType;
  registerSignature: PermissionType;
  viewPrices: PermissionType;
  viewMonthlyTotal: PermissionType;
};

export type UserGroupMembersType = {
  id: number;
  useraccsId: number;
  userAcc: UserAccType;
  usergroupId: number;
  usergroup: UserGroupType;
};

export type UserGroupType = {
  id: number;
  title: string;
  userAcc: UserGroupMembersType[];
  permissions: UserPermissionsType;
};

export enum PermissionType {
  DEFAULT = "default",
  ALLOW = "allow",
  DENIED = "denied",
}

export type UserSettings = {
  acc: string;
  firstName: string;
  lastName: string;
};
