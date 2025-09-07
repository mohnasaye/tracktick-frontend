import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { checkoutService } from '../lib/api/checkout';
import { useAuth } from './useApi';

/**
 * Custom hook for managing checkout state and operations
 */
export const useCheckout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuth();

  /**
   * Handle plan selection and checkout flow
   * @param {Object} plan - The plan object to checkout
   * @param {string} billingCycle - The billing cycle (monthly/yearly)
   */
  const handlePlanSelection = async (plan, billingCycle) => {
    if (!plan) {
      setError('Plan is required');
      return;
    }

    // Wait for auth loading to complete before making decisions
    if (authLoading) {
      return;
    }

    // Handle free plan - redirect to signup or dashboard
    if (plan.is_free) {
      if (isAuthenticated) {
        router.push('/dashboard');
      } else {
        // Redirect to signup with plan preselected
        const signupParams = new URLSearchParams();
        signupParams.set('plan', plan.id);
        signupParams.set('billing', billingCycle);
        router.push(`/sign-up?${signupParams.toString()}`);
      }
      return;
    }

    // For paid plans, check authentication
    if (!isAuthenticated) {
      // Redirect to login with plan and billing cycle preselected
      const loginParams = new URLSearchParams();
      loginParams.set('plan', plan.id);
      loginParams.set('billing', billingCycle);
      loginParams.set('redirect', '/pricing'); // Redirect back to pricing after login
      router.push(`/sign-in?${loginParams.toString()}`);
      return;
    }

    // Authenticated user with paid plan - proceed to checkout
    await checkout(plan.id, billingCycle);
  };

  /**
   * Handle plan checkout process for authenticated users
   * @param {string} planId - The ID of the plan to checkout
   * @param {string} billingCycle - The billing cycle (monthly/yearly)
   */
  const checkout = async (planId, billingCycle) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await checkoutService.createCheckoutSession(
        planId,
        billingCycle
      );

      if (response && !response.error && response.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      } else {
        throw new Error('No redirect URL received from checkout');
      }
    } catch (err) {
      if (err.message === 'AUTHENTICATION_REQUIRED') {
        const loginParams = new URLSearchParams();
        loginParams.set('plan', planId);
        loginParams.set('billing', billingCycle);
        loginParams.set('redirect', '/pricing');
        router.push(`/sign-in?${loginParams.toString()}`);
      } else {
        setError(err.message);
      }
      setIsLoading(false);
    }
  };

  /**
   * Clear any existing errors
   */
  const clearError = () => {
    setError(null);
  };

  return {
    handlePlanSelection,
    checkout,
    isLoading,
    authLoading,
    error,
    clearError,
  };
};
