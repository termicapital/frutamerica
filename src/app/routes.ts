import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/products/frutamerica-raisins",
    Component: LandingPage,
  },
]);
