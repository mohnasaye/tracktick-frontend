import apiClient from './client';
import { API_ENDPOINTS } from './config';

/**
 * Checkout API service for handling plan subscriptions
 */
export const checkoutService = {
  /**
   * Create a checkout session for a plan
   * @param {string} planId - The ID of the plan to checkout
   * @param {string} billingCycle - The billing cycle (monthly/yearly)
   * @returns {Promise<Object>} - The checkout session response
   */
  async createCheckoutSession(planId, billingCycle) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.CHECKOUTS.PLAN, {
        plan_id: planId,
        billing_cycle: billingCycle,
      });

      const responseData = response.data;

      // Check if the API returned an error
      if (responseData.error === true) {
        throw new Error(responseData.message || 'Checkout failed');
      }

      // Return the checkout data
      return {
        success: true,
        error: response.error,
        checkoutUrl: responseData.data?.url,
      };
    } catch (error) {
      // Handle axios errors
      if (error.response) {
        const errorData = error.response.data;

        // Handle authentication errors (Arabic message)
        if (
          error.response.status === 401 ||
          (errorData.error === true &&
            errorData.message?.includes('تسجيل الدخول'))
        ) {
          throw new Error('AUTHENTICATION_REQUIRED');
        }

        // Handle other API errors
        throw new Error(errorData.message || 'Checkout failed');
      }

      // Handle network errors
      if (error.request) {
        throw new Error('Network error. Please check your connection.');
      }

      // Handle other errors
      throw new Error(error.message || 'An unexpected error occurred');
    }
  },
};
