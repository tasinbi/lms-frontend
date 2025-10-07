import { apiClient } from './client';
import { API_ENDPOINTS } from '../constants';
import type { 
  LoginRequest, 
  VerifyOTPRequest, 
  AuthResponse,
  User,
  ApiResponse 
} from '@/types';

// Send OTP
export const sendOTP = async (data: LoginRequest): Promise<ApiResponse> => {
  return apiClient.post(API_ENDPOINTS.AUTH.SEND_OTP, data);
};

// Verify OTP
export const verifyOTP = async (data: VerifyOTPRequest): Promise<AuthResponse> => {
  return apiClient.post(API_ENDPOINTS.AUTH.VERIFY_OTP, data);
};

// Get Profile
export const getProfile = async (): Promise<ApiResponse<User>> => {
  return apiClient.get(API_ENDPOINTS.PROFILE.GET);
};

// Update Profile
export const updateProfile = async (data: Partial<User>): Promise<ApiResponse<User>> => {
  return apiClient.put(API_ENDPOINTS.PROFILE.UPDATE, data);
};

// Delete Account
export const deleteAccount = async (): Promise<ApiResponse> => {
  return apiClient.delete(API_ENDPOINTS.PROFILE.DELETE);
};