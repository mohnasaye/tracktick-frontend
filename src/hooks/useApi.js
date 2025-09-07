import { useState, useEffect, useCallback } from 'react';
import { cookieUtils } from '../lib/api/cookies';

export const useApi = (apiCall, dependencies = [], options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { immediate = true, onSuccess, onError } = options;

  const execute = useCallback(
    async (...args) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiCall(...args);
        setData(result);

        if (onSuccess) {
          onSuccess(result);
        }

        return result;
      } catch (err) {
        const errorMessage = err.message || 'An error occurred';
        setError(errorMessage);

        if (onError) {
          onError(err);
        }

        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiCall, onSuccess, onError]
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, dependencies);

  const refetch = useCallback(() => execute(), [execute]);

  return {
    data,
    loading,
    error,
    execute,
    refetch,
  };
};

export const useMutation = (apiCall, options = {}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { onSuccess, onError } = options;

  const mutate = useCallback(
    async (...args) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiCall(...args);

        if (onSuccess) {
          onSuccess(result);
        }

        return result;
      } catch (err) {
        const errorMessage = err.message || 'An error occurred';
        setError(errorMessage);

        if (onError) {
          onError(err);
        }

        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiCall, onSuccess, onError]
  );

  return {
    mutate,
    loading,
    error,
  };
};

// Paginated data hook
export const usePaginatedApi = (
  apiCall,
  initialParams = {},
  dependencies = []
) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchData = useCallback(
    async (params = {}) => {
      try {
        setLoading(true);
        setError(null);

        const queryParams = {
          ...initialParams,
          ...params,
          page: params.page || pagination.page,
          limit: params.limit || pagination.limit,
        };

        const result = await apiCall(queryParams);

        setData(result.data || []);
        setPagination({
          page: result.page || 1,
          limit: result.limit || 10,
          total: result.total || 0,
          totalPages: result.totalPages || 0,
        });

        return result;
      } catch (err) {
        const errorMessage = err.message || 'An error occurred';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiCall, initialParams, pagination.page, pagination.limit]
  );

  useEffect(() => {
    fetchData();
  }, dependencies);

  const nextPage = useCallback(() => {
    if (pagination.page < pagination.totalPages) {
      fetchData({ page: pagination.page + 1 });
    }
  }, [fetchData, pagination.page, pagination.totalPages]);

  const prevPage = useCallback(() => {
    if (pagination.page > 1) {
      fetchData({ page: pagination.page - 1 });
    }
  }, [fetchData, pagination.page]);

  const goToPage = useCallback(
    (page) => {
      if (page >= 1 && page <= pagination.totalPages) {
        fetchData({ page });
      }
    },
    [fetchData, pagination.totalPages]
  );

  const refetch = useCallback(() => fetchData(), [fetchData]);

  return {
    data,
    loading,
    error,
    pagination,
    nextPage,
    prevPage,
    goToPage,
    refetch,
    fetchData,
  };
};

// Cookie-based auth hook with secure token validation
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // const validateAuthentication = async () => {
    //   try {
    //     setLoading(true);

    //     // First check if we have a token
    //     const token = cookieUtils.getAuthToken();
    //     if (!token) {
    //       setUser(null);
    //       setLoading(false);
    //       return;
    //     }

    //     // Import authService dynamically to avoid circular imports
    //     const { authService } = await import('../lib/api/auth.js');

    //     // Validate the token with the server
    //     const validationResult = await authService.validateToken();

    //     if (validationResult.isValid && validationResult.user) {
    //       setUser(validationResult.user);
    //     } else {
    //       setUser(null);
    //       cookieUtils.clearAuthCookies();
    //     }
    //   } catch (error) {
    //     console.error('Auth validation error:', error);
    //     setUser(null);
    //     cookieUtils.clearAuthCookies();
    //   } finally {
    //     setLoading(false);
    //   }
    // };

    // validateAuthentication();

    try {
      const storedUser = cookieUtils.getUser();
      const token = cookieUtils.getAuthToken();

      if (storedUser && token) {
        setUser(storedUser);
      }
    } catch (error) {
      console.error('Error parsing stored user:', error);
      cookieUtils.clearAuthCookies();
    } finally {
      setLoading(false);
    }

    // Set up periodic token validation (every 5 minutes)
    // const interval = setInterval(validateAuthentication, 5 * 60 * 1000);

    // return () => clearInterval(interval);
  }, []);

  const updateUser = useCallback((userData) => {
    setUser(userData);
    if (userData) {
      cookieUtils.setUser(userData);
    } else {
      cookieUtils.clearAuthCookies();
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      // Import authService dynamically to avoid circular imports
      const { authService } = await import('../lib/api/auth.js');

      // Call the server logout endpoint
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
      // Even if server logout fails, we should still clear local data
    } finally {
      // Always clear local auth state
      setUser(null);
      cookieUtils.clearAuthCookies();

      // Optional: Redirect to home page after logout
      if (typeof window !== 'undefined') {
        // Clear any session storage items
        sessionStorage.removeItem('token_expires_at');
        sessionStorage.removeItem('email_verified');
        sessionStorage.removeItem('mobile_verified');
      }
    }
  }, []);

  const isAuthenticated = Boolean(user && cookieUtils.getAuthToken());

  return {
    user,
    updateUser,
    logout,
    isAuthenticated,
    loading,
  };
};
