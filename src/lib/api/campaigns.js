import apiClient from './client';
import {API_BASES, API_ENDPOINTS} from './config';

export const campaignsService = {
  /**
   * Get campaigns with pagination
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Number of items per page
   * @param {number} params.page - Page number
   * @returns {Promise<Object>} Campaigns data with pagination
   */
  async getCampaigns(params = {}) {
    try {
      const {limit = 25, page = 1} = params;

      const response = await apiClient.get(`${API_ENDPOINTS.CAMPAIGNS}?limit=${limit}&page=${page}`, {
        baseURL: API_BASES.USER_V1,
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        response: error.response,
        request: error.request,
      });
      throw error;
    }
  },

  /**
   * Get campaign by ID
   * @param {string} id - Campaign ID
   * @returns {Promise<Object>} Campaign data
   */
  async getCampaignById(id) {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.CAMPAIGNS}/${id}`, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching campaign:', error);
      throw error;
    }
  },

  /**
   * Create new campaign
   * @param {Object} campaignData - Campaign data
   * @returns {Promise<Object>} Created campaign
   */
  async createCampaign(campaignData) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.CAMPAIGNS, campaignData);
      return response.data;
    } catch (error) {
      console.error('Error creating campaign:', error);
      throw error;
    }
  },

  /**
   * Update campaign
   * @param {string} id - Campaign ID
   * @param {Object} campaignData - Updated campaign data
   * @returns {Promise<Object>} Updated campaign
   */
  async updateCampaign(id, campaignData) {
    try {
      const response = await apiClient.put(`${API_ENDPOINTS.CAMPAIGNS}/${id}`, campaignData);
      return response.data;
    } catch (error) {
      console.error('Error updating campaign:', error);
      throw error;
    }
  },

  /**
   * Delete campaign
   * @param {string} id - Campaign ID
   * @returns {Promise<Object>} Deletion result
   */
  async deleteCampaign(id) {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.CAMPAIGNS}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting campaign:', error);
      throw error;
    }
  },

  /**
   * Get campaign metrics with pagination
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Number of items per page
   * @param {number} params.page - Page number
   * @returns {Promise<Object>} Campaign metrics data with pagination
   */
  async getCampaignMetrics(params = {}) {
    try {
      const {limit = 25, page = 1} = params;

      const response = await apiClient.get(`${API_ENDPOINTS.CAMPAIGNS}/metrics?limit=${limit}&page=${page}`, {
        baseURL: API_BASES.USER_V1,
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching campaign metrics:', error);
      throw error;
    }
  },
};
