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
import { GoogleAuthSuccess } from "./pages/GoogleAuthSuccess";
import { VerifyEmailPage } from "./pages/VerifyEmailPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PublicOnlyRoute } from "./components/PublicOnlyRoute";

export const router = createBrowserRouter([
  // --- Public Routes ---
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/auth/google/success",
    Component: GoogleAuthSuccess,
  },
  // --- Public Only Routes (Auth) ---
  {
    Component: PublicOnlyRoute,
    children: [
      {
        path: "/login",
        Component: LoginPage,
      },
      {
        path: "/signup",
        Component: SignupPage,
      },
      {
        path: "/verify-email",
        Component: VerifyEmailPage,
      },
      {
        path: "/forgot-password",
        Component: ForgotPasswordPage,
      },
      {
        path: "/reset-password",
        Component: ResetPasswordPage,
      },
    ],
  },
  
  // --- Protected Routes ---
  {
    Component: ProtectedRoute,
    children: [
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
    ],
  },
  
  // --- Catch-all ---
  {
    path: "*",
    Component: NotFound,
  },
]);
