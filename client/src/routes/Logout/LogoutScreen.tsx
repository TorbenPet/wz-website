import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/authContext";
import { routes } from "@/lib/routes";

const LogoutScreen = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    void logout().finally(() => navigate(routes.login, { replace: true }));
  }, [logout, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f6f1] text-sm text-[#40504a]">
      Signing out...
    </div>
  );
};

export default LogoutScreen;
