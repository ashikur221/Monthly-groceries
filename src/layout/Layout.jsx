import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import { Outlet, useLocation,ScrollRestoration } from "react-router-dom";

const Layout = () => {
  const { pathname } = useLocation();

  // check if current route starts with /auth
  const hideLayout = pathname.startsWith("/auth");

  return (
    <>
    <ScrollRestoration/>
      {!hideLayout && <Navbar />}
      <Outlet />
      {!hideLayout && <Footer />}
    </>
  );
};

export default Layout;
