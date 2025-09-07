import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { walletService } from '../lib/api/wallet';
import { useAuth } from './useApi';

/**
 * Custom hook for managing wallet state and operations
 */
export const useWallet = () => {
  const [wallets, setWallets] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Fetch wallets data
  const fetchWallets = useCallback(async () => {
    if (!isAuthenticated || authLoading) {
      setLoading(false);
      return;
    }

    console.log('Fetching wallets...');
    setLoading(true);
    setError(null);

    try {
      const response = await walletService.getWallets();
      console.log('Wallet response:', response);
      
      setWallets(response.wallets || []);
      setTotalBalance(response.balance || 0);
    } catch (err) {
      console.error('Wallet fetch error:', err);
      setError(err.message);
      
      if (err.message === 'AUTHENTICATION_REQUIRED') {
        router.push('/sign-in');
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, authLoading, router]);

  // Fetch wallets when authentication state changes
  useEffect(() => {
    fetchWallets();
  }, [fetchWallets]);

  /**
   * Add money to wallet - creates checkout session
   * @param {number} amount - The amount to add to wallet
   */
  const addToWallet = useCallback(async (amount) => {
    if (!isAuthenticated) {
      router.push('/sign-in');
      return;
    }

    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setCheckoutLoading(true);
    setError(null);

    try {
      const response = await walletService.createWalletCheckout(amount);

      if (response && !response.error && response.checkoutUrl) {
        // Redirect to payment gateway
        window.location.href = response.checkoutUrl;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (err) {
      if (err.message === 'AUTHENTICATION_REQUIRED') {
        router.push('/sign-in');
      } else {
        setError(err.message);
      }
    } finally {
      setCheckoutLoading(false);
    }
  }, [isAuthenticated, router]);

  /**
   * Refresh wallet data
   */
  const refreshWallets = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      await fetchWallets();
    } catch (err) {
      setError(err.message);
    }
  }, [isAuthenticated, fetchWallets]);

  /**
   * Clear any existing errors
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Process wallet data
  const walletsSummary = walletService.getWalletsSummary(wallets);

  return {
    // Data
    wallets,
    totalBalance,
    walletsSummary,
    
    // Loading states
    loading,
    checkoutLoading,
    
    // Errors
    error,
    
    // Actions
    addToWallet,
    refreshWallets,
    clearError,
    
    // Auth state
    isAuthenticated,
  };
};
