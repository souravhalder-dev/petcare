import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import Layouts from "../Layouts/Layouts";
import MyProfile from "../Pages/MyProfile";
import Services from "../Pages/Services";
import About from "../Pages/About";
import Login from "../Header/Login";
import Register from "../Header/Register";
import PriviteRouts from "../PrivteRoutes/PriviteRouts";
import ForgotPassword from "../Header/ForgotPassword";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layouts,
    children: [
      {
        index: true,
        loader: () => fetch("./pet.json"),

        Component: Home,
      },
      {
        path: "/services",
        loader: () => fetch("./pet.json"),
        element: (
          <PriviteRouts>
            <Services></Services>
          </PriviteRouts>
        ),
      },
      {
        path: "/myprofile",
        element: (
          <PriviteRouts>
            <MyProfile></MyProfile>
          </PriviteRouts>
        ),
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
    ],
  },
]);
