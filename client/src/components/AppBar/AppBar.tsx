import { LogOut, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/authContext";
import { routes } from "@/lib/routes";
import AppBarTitle from "./Title";
import Logo from "../Logos/Logo";

const AppBar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 flex h-18 items-center justify-between gap-2 border-b border-[#dce4dc] bg-[#f8faf6]/95 px-4 backdrop-blur sm:h-24 sm:px-8 lg:px-24">
      <div className="flex min-w-0 items-center gap-2 sm:gap-8">
        <Logo />
        <AppBarTitle />
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden text-sm text-[#53645c] sm:block">
          {user?.displayName}
        </span>
        {user?.accountType === "coworker" && (
          <button
            type="button"
            title="Invite coworker"
            aria-label="Invite coworker"
            onClick={() => navigate(routes.inviteCoworker)}
            className="inline-flex size-9 items-center justify-center rounded-md text-[#40504a] hover:bg-[#e8eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32634f]"
          >
            <UserPlus size={17} />
          </button>
        )}
        <button
          type="button"
          title="Sign out"
          aria-label="Sign out"
          onClick={() => navigate(routes.logout)}
          className="inline-flex size-9 items-center justify-center rounded-md text-[#40504a] hover:bg-[#e8eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32634f]"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
};

export default AppBar;
