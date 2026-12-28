import { BaseType } from "../types";

export type Address = BaseType & {
  name: string;
  name2?: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  email: string;
  phoneNumber: string;
};
