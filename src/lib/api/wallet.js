import apiClient from './client';
import { API_ENDPOINTS } from './config';
import { formatApiError } from './utils';

/**
 * Wallet API service for handling wallet operations
 */
export const walletService = {
  /**
   * Get user wallets and balance
   * @returns {Promise<Object>} - The wallets data with balance
   */
  async getWallets() {
    try {
      console.log('Wallet Service: Making API call to', API_ENDPOINTS.WALLETS);
      const response = await apiClient.get(API_ENDPOINTS.WALLETS);
      console.log('Wallet Service: API response', response.data);
      
      if (response.data.error === false) {
        return {
          success: true,
          wallets: response.data.data.wallets,
          balance: response.data.data.balance,
          message: response.data.message,
        };
      }
      
      throw new Error(response.data.message || 'Failed to fetch wallets');
    } catch (error) {
      console.error('Wallet Service: API error', error);
      throw new Error(formatApiError(error));
    }
  },

  /**
   * Create a wallet checkout session
   * @param {number} amount - The amount to add to wallet
   * @returns {Promise<Object>} - The checkout session response
   */
  async createWalletCheckout(amount) {
    try {
      if (!amount || amount <= 0) {
        throw new Error('Amount must be greater than 0');
      }

      const response = await apiClient.post(API_ENDPOINTS.CHECKOUTS.WALLET, {
        amount: amount,
      });

      const responseData = response.data;

      // Check if the API returned an error
      if (responseData.error === true) {
        throw new Error(responseData.message || 'Wallet checkout failed');
      }

      // Return the checkout data
      return {
        success: true,
        error: false,
        checkoutUrl: responseData.data?.url,
        reference: responseData.data?.reference,
        id: responseData.data?.id,
        status: responseData.data?.status,
        message: responseData.message,
      };
    } catch (error) {
      // Handle axios errors
      if (error.response) {
        const errorData = error.response.data;

        // Handle authentication errors
        if (
          error.response.status === 401 ||
          (errorData.error === true &&
            (errorData.message?.includes('تسجيل الدخول') ||
             errorData.message?.includes('authentication')))
        ) {
          throw new Error('AUTHENTICATION_REQUIRED');
        }

        // Handle other API errors
        throw new Error(errorData.message || 'Wallet checkout failed');
      }

      // Handle network errors
      if (error.request) {
        throw new Error('Network error. Please check your connection.');
      }

      // Handle other errors
      throw new Error(error.message || 'An unexpected error occurred');
    }
  },

  /**
   * Calculate total wallet balance
   * @param {Array} wallets - Array of wallet objects
   * @returns {number} - Total balance
   */
  calculateTotalBalance(wallets) {
    if (!Array.isArray(wallets)) return 0;
    return wallets.reduce((total, wallet) => total + (wallet.balance || 0), 0);
  },

  /**
   * Get wallets summary statistics
   * @param {Array} wallets - Array of wallet objects
   * @returns {Object} - Summary statistics
   */
  getWalletsSummary(wallets) {
    if (!Array.isArray(wallets)) {
      return {
        totalBalance: 0,
        totalCredit: 0,
        totalDebit: 0,
        transactionCount: 0,
      };
    }

    return wallets.reduce(
      (summary, wallet) => ({
        totalBalance: summary.totalBalance + (wallet.balance || 0),
        totalCredit: summary.totalCredit + (wallet.credit || 0),
        totalDebit: summary.totalDebit + (wallet.debit || 0),
        transactionCount: summary.transactionCount + 1,
      }),
      {
        totalBalance: 0,
        totalCredit: 0,
        totalDebit: 0,
        transactionCount: 0,
      }
    );
  },
};
