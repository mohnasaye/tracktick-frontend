import apiClient from './client';
import {formatApiError} from './utils';
import {API_ENDPOINTS, API_BASES} from './config.js';

export const googleAdsService = {
  connect: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.GOOGLE_ADS.CONNECT, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  getAdAccounts: async (limit = 100) => {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.GOOGLE_ADS.AD_ACCOUNTS}?limit=${limit}`, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  getManagers: async (adAccountId) => {
    try {
      const response = await apiClient.get(`/google-ads/${adAccountId}/managers`, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },

  saveManager: async (adAccountId, customerId) => {
    try {
      const response = await apiClient.post(
        `/ad-accounts/${adAccountId}/customer/connect`,
        {
          customer_id: customerId,
        },
        {
          baseURL: API_BASES.USER_V1,
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },
};
