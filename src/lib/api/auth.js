import apiClient from './client';
import { formatApiError } from './utils';
import { API_ENDPOINTS } from './config.js';
import { cookieUtils } from './cookies';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials
      );

      const responseData = response.data;

      // Handle the new API response format
      if (responseData.error === false && responseData.data) {
        const { data } = responseData;
        const rememberMe = credentials.remember || false;

        if (data.access_token) {
          cookieUtils.setAuthToken(data.access_token, rememberMe);
        }

        if (data.user_data) {
          cookieUtils.setUser(data.user_data, rememberMe);
        }

        // Store additional data if needed
        if (data.expires_at) {
          // Could store expiration time if needed
          sessionStorage.setItem('token_expires_at', data.expires_at);
        }

        // Store verification status
        if (typeof data.email_verified !== 'undefined') {
          sessionStorage.setItem('email_verified', data.email_verified);
        }
        if (typeof data.mobile_verified !== 'undefined') {
          sessionStorage.setItem('mobile_verified', data.mobile_verified);
        }
      }

      return responseData;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  register: async (userData) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AUTH.REGISTER,
        userData
      );
      const responseData = response.data;

      // Handle the new API response format
      if (responseData.error === false && responseData.data) {
        const { data } = responseData;
        const rememberMe = userData.remember || false;

        if (data.access_token) {
          cookieUtils.setAuthToken(data.access_token, rememberMe);
        }

        if (data.user_data) {
          cookieUtils.setUser(data.user_data, rememberMe);
        }

        if (data.expires_at) {
          sessionStorage.setItem('token_expires_at', data.expires_at);
        }

        if (typeof data.email_verified !== 'undefined') {
          sessionStorage.setItem('email_verified', data.email_verified);
        }

        if (typeof data.mobile_verified !== 'undefined') {
          sessionStorage.setItem('mobile_verified', data.mobile_verified);
        }
      }
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  logout: async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      cookieUtils.clearAuthCookies();
    }
  },

  /**
   * Validate the current authentication token
   * @returns {Promise<{isValid: boolean, user?: object}>}
   */
  validateToken: async () => {
    try {
      const token = cookieUtils.getAuthToken();

      if (!token) {
        return { isValid: false };
      }

      // Make a request to validate the token
      // This endpoint should return user data if token is valid
      const response = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);
      console.log('Token validation response:', response);

      if (response.data && response.data.data) {
        // Update user data in cookies if it's valid
        cookieUtils.setUser(response.data.data);
        return {
          isValid: true,
          user: response.data.data,
        };
      }

      return { isValid: false };
    } catch (error) {
      console.error('Token validation failed:', error);

      // Clear invalid tokens
      cookieUtils.clearAuthCookies();

      return { isValid: false };
    }
  },
  checkAuthStatus: async () => {
    const result = await authService.validateToken();
    return result.isValid;
  },

  getCurrentUser: async () => {
    const result = await authService.validateToken();
    return result.isValid ? result.user : null;
  },

  getUserFromCookies: () => {
    return cookieUtils.getUser();
  },

  isAuthenticated: () => {
    return cookieUtils.isAuthenticated();
  },
};
