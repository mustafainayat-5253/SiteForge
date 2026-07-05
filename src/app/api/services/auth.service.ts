import { apiClient } from '../client';
import { User } from '../../store/authStore';

export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: User;
  };
}

class AuthService {
  async getMe(): Promise<AuthResponse> {
    const response = await apiClient.get<AuthResponse>('/auth/me');
    return response.data;
  }

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  }

  async login(data: { email: string; password: string; rememberMe?: boolean }): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async register(data: any): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async verifyEmail(data: { token: string }): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/verify-email', data);
    return response.data;
  }

  async forgotPassword(email: string): Promise<{ success: boolean; data: any }> {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  }

  async resetPassword(data: { token: string; newPassword: string }): Promise<{ success: boolean; data: any }> {
    const response = await apiClient.post('/auth/reset-password', data);
    return response.data;
  }

  async refresh(): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/refresh');
    return response.data;
  }
}

export const authService = new AuthService();
