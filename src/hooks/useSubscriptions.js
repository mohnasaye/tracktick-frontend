import { useState, useEffect, useCallback } from 'react';
import { subscriptionsService } from '@/lib/api';

/**
 * Custom hook for managing subscription data
 * @returns {Object} Hook state and functions
 */
export const useSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await subscriptionsService.getSubscriptions();

      if (response.error === false && response.data) {
        setSubscriptions(response.data);
      } else {
        setError(response.message || 'Failed to fetch subscriptions');
      }
    } catch (err) {
      setError('Failed to load subscriptions');
      console.error('Error fetching subscriptions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    subscriptions,
    loading,
    error,
    refetch: fetchSubscriptions,
    clearError: () => setError(null),
  };
};
