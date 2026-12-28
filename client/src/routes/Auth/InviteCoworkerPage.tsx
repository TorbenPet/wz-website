import { useNavigate } from "react-router-dom";
import { routes } from "@/lib/routes";
import AuthShell from "./AuthShell";
import CoworkerInvitationForm from "./CoworkerInvitationForm";

const InviteCoworkerPage = () => {
  const navigate = useNavigate();

  return (
    <AuthShell eyebrow="Team" title="Mitarbeiter einladen">
      <CoworkerInvitationForm onDone={() => navigate(routes.coworker)} />
    </AuthShell>
  );
};

export default InviteCoworkerPage;
