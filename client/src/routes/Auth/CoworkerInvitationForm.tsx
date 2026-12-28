import { useState, type FormEvent } from "react";
import { Send, UserRoundPlus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth, type CoworkerInvitation } from "@/hooks/authContext";
import { Button } from "@/components/ui/button";

const fieldClassName =
  "mt-1 h-10 w-full border border-[#ccd7cd] bg-white px-3 text-sm text-[#20372f] outline-none transition focus:border-[#3d755b] focus:ring-2 focus:ring-[#3d755b]/15";

const emptyProfile: CoworkerInvitation = {
  email: "",
  name: "",
  street: "",
  zip: "",
  city: "",
  country: "",
  phoneNumber: "",
};

const CoworkerInvitationForm = ({ onDone }: { onDone: () => void }) => {
  const { inviteCoworker } = useAuth();
  const queryClient = useQueryClient();
  const [profile, setProfile] = useState(emptyProfile);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof CoworkerInvitation, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await inviteCoworker(profile);
      await queryClient.invalidateQueries({ queryKey: ["coworker", "list"] });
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

  if (sent) {
    return (
      <div className="space-y-5 text-sm text-[#53645c]">
        <p>Die Einladung wurde an {profile.email} gesendet.</p>
        <Button type="button" variant="success" onClick={onDone}>
          Fertig
        </Button>
      </div>
    );
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium text-[#082567]">
        Name
        <input
          className={fieldClassName}
          autoComplete="name"
          required
          maxLength={200}
          value={profile.name}
          onChange={(event) => updateField("name", event.target.value)}
        />
      </label>
      <label className="block text-sm font-medium text-[#082567]">
        E-Mail-Adresse
        <input
          className={fieldClassName}
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={profile.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </label>
      <label className="block text-sm font-medium text-[#082567]">
        Straße und Hausnummer
        <input
          className={fieldClassName}
          autoComplete="street-address"
          required
          maxLength={200}
          value={profile.street}
          onChange={(event) => updateField("street", event.target.value)}
        />
      </label>
      <div className="grid grid-cols-[minmax(90px,0.65fr)_minmax(0,1.35fr)] gap-3">
        <label className="block text-sm font-medium text-[#082567]">
          PLZ
          <input
            className={fieldClassName}
            autoComplete="postal-code"
            required
            maxLength={30}
            value={profile.zip}
            onChange={(event) => updateField("zip", event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium text-[#082567]">
          Stadt
          <input
            className={fieldClassName}
            autoComplete="address-level2"
            required
            maxLength={100}
            value={profile.city}
            onChange={(event) => updateField("city", event.target.value)}
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium text-[#082567]">
          Land
          <input
            className={fieldClassName}
            autoComplete="country-name"
            required
            maxLength={100}
            value={profile.country}
            onChange={(event) => updateField("country", event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium text-[#082567]">
          Telefon
          <input
            className={fieldClassName}
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={profile.phoneNumber}
            onChange={(event) => updateField("phoneNumber", event.target.value)}
          />
        </label>
      </div>
      {error && (
        <p
          role="alert"
          className="border-l-2 border-[#b74a3c] pl-3 text-sm text-[#9b372b]"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 flex h-11 w-full items-center justify-center gap-2 bg-[#00aeef] px-4 text-sm font-semibold text-white transition hover:bg-[#204c39] disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? <Send size={16} /> : <UserRoundPlus size={16} />}
        {isSubmitting ? "Einladung wird gesendet..." : "Einladung senden"}
      </button>
    </form>
  );
};

export default CoworkerInvitationForm;
