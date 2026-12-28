import { portalUrl } from "@/lib/routes";

const Logo = () => {
  return <img src={portalUrl("/logo-trans.png")} height="48" width="48" />;
};

export default Logo;
