import { createBrowserRouter } from "react-router";
import { Home } from "../home/Home";
import { Register } from "../register/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
