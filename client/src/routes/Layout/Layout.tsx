import AppBar from "@/components/AppBar/AppBar";
import { Toaster, ToastProvider } from "@/components/ui/toast";
// import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";
import { portalUrl } from "@/lib/routes";

const Layout = () => {
  return (
    <>
      <ToastProvider>
        <div className="flex flex-col min-h-screen overflow-x-clip h-full relative">
          {/* Transparent App Bar with Blur Effect */}
          <AppBar />

          {/* Content padding to account for fixed app bar */}
          <div className="flex flex-1 flex-col">
            {/* Left side background image (rotated) */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundImage: `url('${portalUrl("/bg.png")}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                opacity: 0.1,
                zIndex: 0,
              }}
            />
            <div className="z-10 flex flex-1 flex-col">
              <Outlet />
            </div>
          </div>
          {/* <Toaster /> */}
          <Toaster />
        </div>
      </ToastProvider>
    </>
  );
};

export default Layout;
