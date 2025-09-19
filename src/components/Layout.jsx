import { Outlet, useNavigation, useLocation } from "react-router";
import Loader from "./Loader";
import Header from "./Header";

const Layout = () => {
  const navigation = useNavigation();
  const location = useLocation();

  // Define routes that should be centered (auth pages)
  const authRoutes = ["/login", "/signUp"];
  const isAuthPage = authRoutes.includes(location.pathname);

  if (navigation.state === "loading") return <Loader />;

  return (
    <>
      {isAuthPage ?? <Header />}
      <Outlet />
    </>
  );
};

export default Layout;
