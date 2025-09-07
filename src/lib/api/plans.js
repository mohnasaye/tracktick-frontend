import apiClient from './client';
import { API_ENDPOINTS } from './config';

/**
 * Plans API service
 * Handles all plan-related API operations
 */
export const plansService = {
  /**
   * Fetch all plans with optional limit
   * @param {Object} options - Query options
   * @param {number} options.limit - Maximum number of plans to fetch
   * @returns {Promise} API response with plans data
   */
  async getPlans(options = {}) {
    try {
      const queryParams = new URLSearchParams();

      if (options.limit) {
        queryParams.append('limit', options.limit.toString());
      }

      const url = queryParams.toString()
        ? `${API_ENDPOINTS.PLANS}?${queryParams.toString()}`
        : API_ENDPOINTS.PLANS;

      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching plans:', error);
      throw error;
    }
  },

  /**
   * Fetch a specific plan by ID
   * @param {string} id - Plan ID
   * @returns {Promise} API response with plan data
   */
  async getPlanById(id) {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.PLANS}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching plan by ID:', error);
      throw error;
    }
  },
};
