import { createBrowserRouter } from "react-router";
import Login from "../components/Login";
import Signup from "../components/Signup";
import { handleLogin, handleSignUp } from "../helper/handleForms";
import ErrorPage from "../pages/ErrorPage";
import Layout from "../components/Layout";
import Dashboard from "../pages/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    Component: Layout,
    children: [
      {
        path: "/login",
        Component: Login,
        action: handleLogin,
      },
      {
        path: "/signUp",
        Component: Signup,
        action: handleSignUp,
      },
      {
        path: "/dashboard",
        Component: Dashboard,
      },
    ],
  },
]);

export default router;
