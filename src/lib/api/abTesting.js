import apiClient from './client';
import {API_BASES} from './config';

export const abTestingService = {
  async getABTestingData(campaignId, params = {}) {
    try {
      const {limit = 25} = params;
      const response = await apiClient.get(`/AB_testing/${campaignId}?limit=${limit}`, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching AB testing data:', error);
      throw error;
    }
  },
};
