import AddressForm, {
  type AddressFormValue,
} from "@/components/ui/Address/AddressForm";
import { Button } from "@/components/ui/button";
import EasyDialog from "@/components/ui/EasyDialog/EasyDialog";
import { useAuth } from "@/hooks/authContext";
import { Plus } from "lucide-react";
import { useState, type FormEvent } from "react";

const emptyAddress: AddressFormValue = {
  name: "",
  name2: "",
  street: "",
  zip: "",
  city: "",
  country: "",
  email: "",
  phoneNumber: "",
};

const ClientCreator = () => {
  const { inviteClient } = useAuth();
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState<AddressFormValue>(emptyAddress);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await inviteClient({
        email: address.email,
        name: address.name,
        name2: address.name2 ?? "",
        street: address.street,
        zip: address.zip,
        city: address.city,
        country: address.country,
        phoneNumber: address.phoneNumber,
      });
      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Die Einladung konnte nicht gesendet werden.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeDialog = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setAddress(emptyAddress);
      setError("");
      setSent(false);
    }
  };

  return (
    <>
      <Button variant="success" onClick={() => setOpen(true)}>
        <Plus />
        Neuer Kunde
      </Button>
      <EasyDialog
        open={open}
        setOpen={closeDialog}
        title="Kunden erstellen"
        description="Der Kunde erhält einen einmaligen Link zur Einrichtung seines Accounts."
      >
        {sent ? (
          <div className="space-y-4 text-sm text-[#53645c]">
            <p>Die Einladung wurde an {address.email} gesendet.</p>
            <Button
              type="button"
              variant="success"
              onClick={() => closeDialog(false)}
            >
              Fertig
            </Button>
          </div>
        ) : (
          <form className="space-y-3" onSubmit={handleSubmit}>
            <AddressForm address={address} onChange={setAddress} />
            {error && (
              <p
                role="alert"
                className="border-l-2 border-[#b74a3c] pl-3 text-sm text-[#9b372b]"
              >
                {error}
              </p>
            )}
            <Button
              type="submit"
              variant="success"
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting
                ? "Einladung wird gesendet..."
                : "Einladung senden"}
            </Button>
          </form>
        )}
      </EasyDialog>
    </>
  );
};

export default ClientCreator;
