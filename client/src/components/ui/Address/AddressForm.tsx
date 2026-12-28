import { Address } from "@/lib/types/address.types";
import LabeledInput from "../Labeled/LabeledInput";

export type AddressFormValue = Pick<
  Address,
  | "name"
  | "name2"
  | "street"
  | "zip"
  | "city"
  | "country"
  | "email"
  | "phoneNumber"
>;

interface AddressFormProps<T extends AddressFormValue> {
  address: T;
  onChange: (address: T) => void;
}

const INPUT_CLASSNAME = "w-full";

const AddressForm = <T extends AddressFormValue>({
  address,
  onChange,
}: AddressFormProps<T>) => {
  return (
    <div className="flex flex-col w-full items-center gap-2">
      <LabeledInput
        label="Name"
        className={INPUT_CLASSNAME}
        value={address.name}
        onChange={(e) => onChange({ ...address, name: e.target.value })}
      />
      <LabeledInput
        label="Name 2"
        className={INPUT_CLASSNAME}
        value={address.name2}
        onChange={(e) => onChange({ ...address, name2: e.target.value })}
      />
      <LabeledInput
        label="Straße"
        className={INPUT_CLASSNAME}
        value={address.street}
        onChange={(e) => onChange({ ...address, street: e.target.value })}
      />
      <LabeledInput
        label="PLZ"
        className={INPUT_CLASSNAME}
        value={address.zip}
        onChange={(e) => onChange({ ...address, zip: e.target.value })}
      />
      <LabeledInput
        label="Stadt"
        className={INPUT_CLASSNAME}
        value={address.city}
        onChange={(e) => onChange({ ...address, city: e.target.value })}
      />
      <LabeledInput
        label="Land"
        className={INPUT_CLASSNAME}
        value={address.country}
        onChange={(e) => onChange({ ...address, country: e.target.value })}
      />
      <LabeledInput
        label="Email"
        type="email"
        className={INPUT_CLASSNAME}
        value={address.email}
        onChange={(e) => onChange({ ...address, email: e.target.value })}
      />
      <LabeledInput
        label="Telefonnummer"
        className={INPUT_CLASSNAME}
        value={address.phoneNumber}
        onChange={(e) => onChange({ ...address, phoneNumber: e.target.value })}
      />
    </div>
  );
};

export default AddressForm;
