import apiClient from './client';
import { formatApiError } from './utils';
import { API_ENDPOINTS } from './config';

export const otpService = {
  sendOTP: async () => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.EMAIL_VERIFICATION.SEND
      );
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  verifyOTP: async (otp) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.EMAIL_VERIFICATION.VERIFY,
        {
          otp,
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },
};
