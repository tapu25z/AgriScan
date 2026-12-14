import { API_ENDPOINTS } from "../constants";
import { axiosClient } from "./axios-client";

export const authApi = {
  login: async (data: any) => {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.LOGIN, data);
    return response.data;
  },

  register: async (data: any) => {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await axiosClient.post(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      { email },
    );
    return response.data;
  },

  verifyOtp: async (email: string, otp: string) => {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.VERIFY_OTP, {
      email,
      otp,
    });
    return response.data;
  },

  resetPassword: async (data: any) => {
    const response = await axiosClient.post(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      data,
    );
    return response.data;
  },

  getProfile: async () =>
    (await axiosClient.get(API_ENDPOINTS.AUTH.PROFILE)).data,

  logout: async () => {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  },

  setPassword: async (newPassword: string) => {
    const response = await axiosClient.post(API_ENDPOINTS.AUTH.SET_PASSWORD, {
      newPassword,
    });
    return response.data;
  },
};
