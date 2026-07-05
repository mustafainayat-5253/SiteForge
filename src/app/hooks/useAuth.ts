import { useMutation, useQuery } from '@tanstack/react-query';
import { authService } from '../api/services/auth.service';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const logoutState = useAuthStore((state) => state.logout);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Hook to fetch the current user profile using the token
  const useUserQuery = () => {
    return useQuery({
      queryKey: ['user', 'me'],
      queryFn: () => authService.getMe(),
      enabled: isAuthenticated, // Only fetch if we have a token
    });
  };

  // Hook to handle logout
  const useLogoutMutation = () => {
    return useMutation({
      mutationFn: () => authService.logout(),
      onSuccess: () => {
        logoutState();
        // Option: clear query cache here
      },
    });
  };

  return {
    useUserQuery,
    useLogoutMutation,
    setAuth,
    logoutState,
  };
};
