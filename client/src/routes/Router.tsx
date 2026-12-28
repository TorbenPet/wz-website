import { lazy, Suspense } from "react";
import {
  Navigate,
  Outlet,
  Route,
  BrowserRouter as RouterJSX,
  Routes,
  useLocation,
} from "react-router-dom";
import { AuthProvider } from "@/hooks/Auth";
import { useAuth, type AuthUser } from "@/hooks/authContext";
import { accountHomePath, routes } from "@/lib/routes";

const Layout = lazy(() => import("./Layout/Layout"));
const Client = lazy(() => import("./Test/Client"));
const UnauthorizedPage = lazy(() => import("./Unauthorized/Unauthorized"));
const LogoutScreen = lazy(() => import("./Logout/LogoutScreen"));
const LoginPage = lazy(() => import("./Auth/LoginPage"));
const AcceptInvitationPage = lazy(() => import("./Auth/AcceptInvitationPage"));
const InviteCoworkerPage = lazy(() => import("./Auth/InviteCoworkerPage"));
const DocumentViewerRoute = lazy(
  () => import("./DocumentViewer/DocumentViewerRoute"),
);
const CoworkerPage = lazy(() => import("./Test/Test"));

const PageLoading = () => (
  <div
    role="status"
    className="flex min-h-[40vh] flex-1 items-center justify-center bg-[#f4f6f1] text-sm text-[#40504a]"
  >
    Seite wird geladen...
  </div>
);

const PageOutlet = () => (
  <Suspense fallback={<PageLoading />}>
    <Outlet />
  </Suspense>
);

const RequireAuth = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="min-h-screen bg-[#f4f6f1]" aria-label="Loading" />;
  }
  if (!isAuthenticated) {
    return <Navigate to={routes.login} replace state={{ from: location }} />;
  }
  return <Outlet />;
};

const RequireAccountType = ({
  accountType,
}: {
  accountType: AuthUser["accountType"];
}) => {
  const { user } = useAuth();
  if (user?.accountType !== accountType) {
    return <Navigate to={routes.unauthorized} replace />;
  }
  return <Outlet />;
};

const AccountHome = () => {
  const { user } = useAuth();
  return <Navigate to={user ? accountHomePath(user.accountType) : routes.login} replace />;
};

const Router = () => {
  return (
    <RouterJSX basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path={routes.login} element={<LoginPage />} />
            <Route
              path={routes.acceptInvitation}
              element={<AcceptInvitationPage />}
            />
            <Route path={routes.unauthorized} element={<UnauthorizedPage />} />
            <Route path={routes.logout} element={<LogoutScreen />} />
            <Route element={<RequireAuth />}>
              <Route element={<Layout />}>
                <Route element={<PageOutlet />}>
                  <Route path="/" element={<AccountHome />} />
                  <Route element={<RequireAccountType accountType="client" />}>
                    <Route path={routes.client} element={<Client />} />
                  </Route>
                  <Route path={routes.document} element={<DocumentViewerRoute />} />
                  <Route
                    element={<RequireAccountType accountType="coworker" />}
                  >
                    <Route path={routes.coworker} element={<CoworkerPage />} />
                    <Route
                      path={routes.inviteCoworker}
                      element={<InviteCoworkerPage />}
                    />
                  </Route>
                </Route>
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
    </RouterJSX>
  );
};

export default Router;
