import apiClient from './client';
import { API_ENDPOINTS } from './config';

/**
 * Subscriptions API service
 * Handles all subscription-related API operations
 */
export const subscriptionsService = {
  /**
   * Fetch user subscriptions with optional filters
   * @returns {Promise} API response with subscriptions data
   */
  async getSubscriptions() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.SUBSCRIPTIONS);
      return response.data;
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      throw error;
    }
  },
};
