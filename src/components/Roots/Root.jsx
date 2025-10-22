import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import Layouts from "../Layouts/Layouts";
import MyProfile from "../Pages/MyProfile";
import Services from "../Pages/Services";
import About from "../Pages/About";
import Login from "../Header/Login";
import Register from "../Header/Register";
import PriviteRouts from "../PrivteRoutes/PriviteRouts";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layouts,
    children: [
      { index: true, Component: Home },
      {
        path: "/services",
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
    ],
  },
]);
