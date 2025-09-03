import { useSettingsStore } from "@/lib/store/SettingsStore";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  checkAuthStatus: () => Promise<void>;
  handleAuthError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const LOGIN_SERVER_URL = import.meta.env.VITE_LOGIN_SERVER_URL;
  const REDIRECT_URL = import.meta.env.VITE_AUTH_REDIRECT_URL;
  const COMPANY_LOGIN_URL = `${LOGIN_SERVER_URL}/login?from=${encodeURI(REDIRECT_URL)}`;
  const setUserAcc = useSettingsStore().setUserAcc;
  const authCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const checkAuth = useCallback(
    async (isBackground = false) => {
      try {
        const fetchRes = await fetch("/api", {
          method: "GET",
          credentials: "include",
        });
        const bla = await fetchRes.json();

        if (bla.error === "Unauthorized") {
          if (isBackground) {
            // If this is a background check and we're unauthorized, redirect to login
            window.location.href = COMPANY_LOGIN_URL;
          } else {
            window.location.href = "/unauthorized";
          }
          return;
        }

        if (bla.msg === "Hello World!") {
          setUserAcc(bla.user);
          setIsAuthenticated(true);
          return;
        }

        throw new Error("Not authorized. Redirecting to login.");
      } catch (err) {
        console.log(err);
        if (isAuthenticated) {
          // If we were previously authenticated but now can't auth, likely token expired
          console.log("Authentication lost, redirecting to login...");
        }
        window.location.href = COMPANY_LOGIN_URL;
      }
    },
    [COMPANY_LOGIN_URL, setUserAcc, isAuthenticated]
  );

  const checkAuthStatus = useCallback(async () => {
    await checkAuth(true);
  }, [checkAuth]);

  const handleAuthError = useCallback(() => {
    // Called when an API call fails with auth error
    console.log("API authentication error detected, checking auth status...");
    checkAuth(true);
  }, [checkAuth]);

  const startPeriodicAuthCheck = useCallback(() => {
    // Check authentication every 5 minutes
    authCheckIntervalRef.current = setInterval(
      () => {
        checkAuth(true);
      },
      5 * 60 * 1000
    ); // 5 minutes
  }, [checkAuth]);

  const stopPeriodicAuthCheck = useCallback(() => {
    if (authCheckIntervalRef.current) {
      clearInterval(authCheckIntervalRef.current);
      authCheckIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      await checkAuth(false);
      setIsInitialLoad(false);
      startPeriodicAuthCheck();
    };

    initAuth();

    // Cleanup interval on unmount
    return () => {
      stopPeriodicAuthCheck();
    };
  }, [checkAuth, startPeriodicAuthCheck, stopPeriodicAuthCheck]);

  // Also check auth when the page becomes visible again
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && isAuthenticated) {
        checkAuth(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [checkAuth, isAuthenticated]);

  if (isInitialLoad) {
    return null; // Prevent rendering until authentication is checked
  }

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, checkAuthStatus, handleAuthError }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
