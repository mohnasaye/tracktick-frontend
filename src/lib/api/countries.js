import apiClient from './client';
import { API_ENDPOINTS } from './config.js';
import { formatApiError } from './utils';

export const countriesService = {
  getCountries: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      if (params.limit) {
        queryParams.append('limit', params.limit);
      }

      const queryString = queryParams.toString();
      const endpoint = queryString
        ? `${API_ENDPOINTS.COUNTRIES}?${queryString}`
        : API_ENDPOINTS.COUNTRIES;

      const response = await apiClient.get(endpoint);
      return response;
    } catch (error) {
      throw new Error(formatApiError(error));
    }
  },
};
