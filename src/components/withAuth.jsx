'use client';
import { useAuth } from '@/hooks/useApi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AuthLoadingSpinner from './AuthLoadingSpinner';

/**
 * Higher-order component for protecting routes
 * @param {React.Component} WrappedComponent - Component to protect
 * @param {Object} options - Configuration options
 * @returns {React.Component} Protected component
 */
export const withAuth = (WrappedComponent, options = {}) => {
  const { redirectTo = '/sign-in', loadingComponent = null } = options;

  return function AuthProtectedComponent(props) {
    const { user, isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !isAuthenticated) {
        router.push(redirectTo);
      }
    }, [loading, isAuthenticated, router]);

    // Show loading component while checking auth
    if (loading) {
      return loadingComponent || <AuthLoadingSpinner />;
    }

    // Don't render the component if not authenticated
    if (!isAuthenticated) {
      return null;
    }

    // Render the protected component with user data
    return <WrappedComponent {...props} user={user} />;
  };
};

/**
 * Hook for protecting routes in function components
 * @param {Object} options - Configuration options
 */
export const useAuthProtection = (options = {}) => {
  const { redirectTo = '/sign-in' } = options;
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push(redirectTo);
    }
  }, [loading, isAuthenticated, router, redirectTo]);

  return { isAuthenticated, loading };
};
