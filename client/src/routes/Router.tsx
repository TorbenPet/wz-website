import { Route, BrowserRouter as RouterJSX, Routes } from "react-router-dom";
import Home from "./Home/Home";
import Layout from "./Layout/Layout";
import Test from "./Test/Test";
import UnauthorizedPage from "./Unauthorized/Unauthorized";
import { AuthProvider } from "@/hooks/Auth";
import LogoutScreen from "./Logout/LogoutScreen";

const Router = () => {
  return (
    <RouterJSX>
      <Routes>
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/logout" element={<LogoutScreen />} />
        <Route
          element={
            <AuthProvider>
              <Layout />
            </AuthProvider>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<Test />} />
        </Route>
      </Routes>
    </RouterJSX>
  );
};

export default Router;
