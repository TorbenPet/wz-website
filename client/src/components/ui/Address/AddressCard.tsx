import { Address } from "@/lib/types/address.types";
import { apiUrl } from "@/lib/routes";
import { Card, CardContent, CardHeader, CardTitle } from "../card";
import { FC, useCallback, useState } from "react";
import { BuildingComplex, Flag, Mail, Phone, Road, User } from "lucide-react";
import EasyDialog from "../EasyDialog/EasyDialog";
import AddressForm from "./AddressForm";
import { Button } from "../button";
import { toast } from "../toast";

interface Props {
  address: Address;
}

const AddressCard: FC<Props> = ({ address }) => {
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [addressValue, setAddressValue] = useState<Address>(address);

  const handleAddressChange = useCallback(async () => {
    const { id, ...data } = addressValue;
    try {
      const res = await fetch(apiUrl("/address"), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          data,
        }),
      });
      if (!res.ok) {
        toast.add({
          title: "Es ist ein Fehler bei der Verarbeitung aufgetreten.",
        });
        console.log("res: ", res);
        return;
      }
      toast.add({ title: "Die Adresse wurde aktualisiert." });
    } catch (err) {
      console.log(err);
      toast.add({
        title: "Es ist ein Fehler bei der Übertragung aufgetreten.",
      });
    }
  }, [addressValue]);

  return (
    <Card className="w-full h-fit">
      <CardHeader>
        <CardTitle className="text-center">Addresse</CardTitle>
      </CardHeader>
      <CardContent
        className=" hover:cursor-pointer"
        onClick={() => {
          setDialogOpen(true);
        }}
      >
        <div className="flex flex-wrap justify-around gap-4 text-sm">
          <div className="flex min-w-0 flex-col gap-1 break-words">
            <SmallLine>
              <div className="flex items-center gap-1">
                <User size={12} /> {address.name}
              </div>
            </SmallLine>
            {address.name2 && <SmallLine>{address.name2}</SmallLine>}
            <SmallLine>
              <div className="flex items-center gap-1">
                <Road size={12} />
                {address.street}
              </div>
            </SmallLine>
            <SmallLine>
              <div className="flex items-center gap-1">
                <BuildingComplex size={12} />
                {address.zip} {address.city}
              </div>
            </SmallLine>
            <SmallLine>
              <div className="flex items-center gap-1">
                <Flag size={12} />
                {address.country}
              </div>
            </SmallLine>
          </div>
          <div className="flex min-w-0 flex-col gap-1 break-all">
            <SmallLine>
              <div className="flex items-center gap-1">
                <Mail size={12} /> {address.email}
              </div>
            </SmallLine>
            <SmallLine>
              <div className="flex items-center gap-1">
                <Phone size={12} /> {address.phoneNumber}
              </div>
            </SmallLine>
          </div>
        </div>
      </CardContent>
      <EasyDialog
        title="Adresse bearbeiten"
        open={dialogOpen}
        setOpen={setDialogOpen}
      >
        <div className="flex flex-col gap-4 px-4">
          <AddressForm address={addressValue} onChange={setAddressValue} />
          <Button variant="success" onClick={handleAddressChange}>
            Speichern
          </Button>
        </div>
      </EasyDialog>
    </Card>
  );
};

export default AddressCard;

interface LineProps {
  children?: React.ReactNode;
}

const SmallLine: FC<LineProps> = ({ children }) => {
  return <span className="">{children}</span>;
};
