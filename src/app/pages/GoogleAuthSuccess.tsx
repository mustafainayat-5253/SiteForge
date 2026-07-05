import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useAuthStore } from "../store/authStore";
import { authService } from "../api/services/auth.service";

export function GoogleAuthSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const completeLogin = async () => {
      const token = searchParams.get("token");
      if (token) {
        // Temporarily set the token in the store so the apiClient can use it
        useAuthStore.setState({ accessToken: token, isAuthenticated: true });

        try {
          // Fetch the user's profile using the new token
          const response = await authService.getMe();
          const user = response.data.user;

          // Save both user and token properly to Zustand
          setAuth(user, token);
          
          navigate("/dashboard", { replace: true });
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
          navigate("/login?error=profile_fetch_failed", { replace: true });
        }
      } else {
        navigate("/login?error=google_auth_failed", { replace: true });
      }
    };

    completeLogin();
  }, [searchParams, navigate, setAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 flex-col gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p className="text-gray-600 font-medium">Completing login...</p>
    </div>
  );
}
