export type BaseType = {
  id: number;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
};

export type DBFile = BaseType & {
  fileName: string;
};
