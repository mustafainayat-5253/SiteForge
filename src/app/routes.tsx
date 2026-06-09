import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { EditorPage } from "./pages/EditorPage";
import { DeploymentPage } from "./pages/DeploymentPage";
import { BillingPage } from "./pages/BillingPage";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/dashboard",
    Component: DashboardPage,
  },
  {
    path: "/marketplace",
    Component: MarketplacePage,
  },
  {
    path: "/editor/:siteId",
    Component: EditorPage,
  },
  {
    path: "/deployment/:siteId",
    Component: DeploymentPage,
  },
  {
    path: "/billing",
    Component: BillingPage,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
