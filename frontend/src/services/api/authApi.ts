import axiosClient from './axiosClient';
import { AuthResponse, LoginRequest, RegisterRequest } from '../../types/auth';

export const authApi = {
  login: (payload: LoginRequest) => axiosClient.post<AuthResponse>('/auth/login', payload),
  register: (payload: RegisterRequest) => axiosClient.post('/auth/register', payload),
  forgotPassword: (email: string) => axiosClient.post('/auth/forgot-password', { email }),
  verifyOtp: (email: string, otp: string, purpose: string) =>
    axiosClient.post('/auth/verify-otp', { email, otp, purpose }),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    axiosClient.post('/auth/change-password', payload),
};
