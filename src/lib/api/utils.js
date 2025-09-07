// API utility functions and helpers
import { ERROR_MESSAGES, CONTENT_TYPES, REQUEST_HEADERS } from './config.js';

export const formatApiError = (error) => {
  if (error.response?.data?.error && error.response?.data?.message) {
    const errorMessages = error.response.data.message;

    if (typeof errorMessages === 'object' && !Array.isArray(errorMessages)) {
      const allErrors = [];
      Object.entries(errorMessages).forEach(([field, messages]) => {
        if (Array.isArray(messages)) {
          allErrors.push(...messages);
        } else {
          allErrors.push(messages);
        }
      });
      return allErrors.join(', ');
    }

    // If message is a string
    if (typeof errorMessages === 'string') {
      return errorMessages;
    }

    // If message is an array
    if (Array.isArray(errorMessages)) {
      return errorMessages.join(', ');
    }
  }

  // Fallback to generic error handling
  return (
    error.response?.data?.message ||
    error.message ||
    ERROR_MESSAGES.NETWORK_ERROR
  );
};

// Transform data for API requests
export const transformRequestData = (data, transforms = {}) => {
  const transformed = { ...data };

  Object.entries(transforms).forEach(([key, transform]) => {
    if (transformed[key] !== undefined) {
      transformed[key] = transform(transformed[key]);
    }
  });

  return transformed;
};

// Create query string from params object
export const createQueryString = (params) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, item));
      } else {
        searchParams.append(key, value.toString());
      }
    }
  });

  return searchParams.toString();
};

// Download file from blob response
export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Upload file with progress tracking
export const uploadFileWithProgress = async (apiCall, file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);

  return await apiCall(formData, {
    headers: {
      [REQUEST_HEADERS.CONTENT_TYPE]: CONTENT_TYPES.FORM_DATA,
    },
    onUploadProgress: (progressEvent) => {
      const percentCompleted = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      if (onProgress) {
        onProgress(percentCompleted);
      }
    },
  });
};

// Retry API call with exponential backoff
export const retryApiCall = async (apiCall, maxRetries = 3, delay = 1000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await apiCall();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      // Don't retry on client errors (4xx)
      if (error.response?.status >= 400 && error.response?.status < 500) {
        throw error;
      }

      // Wait before retrying with exponential backoff
      await new Promise((resolve) =>
        setTimeout(resolve, delay * Math.pow(2, attempt - 1))
      );
    }
  }
};

// Format date for API requests
export const formatDateForApi = (date) => {
  if (!date) return null;

  if (typeof date === 'string') {
    return date;
  }

  if (date instanceof Date) {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
  }

  return null;
};

// Parse API date response
export const parseApiDate = (dateString) => {
  if (!dateString) return null;
  return new Date(dateString);
};

// Validate file before upload
export const validateFile = (file, options = {}) => {
  const {
    maxSize = FILE_UPLOAD.MAX_SIZE, // 5MB default
    allowedTypes = FILE_UPLOAD.ALLOWED_IMAGE_TYPES,
  } = options;

  const errors = [];

  if (file.size > maxSize) {
    errors.push(
      `File size must be less than ${Math.round(maxSize / (1024 * 1024))}MB`
    );
  }

  if (!allowedTypes.includes(file.type)) {
    errors.push(`File type must be one of: ${allowedTypes.join(', ')}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Batch API requests
export const batchApiRequests = async (requests, batchSize = 5) => {
  const results = [];

  for (let i = 0; i < requests.length; i += batchSize) {
    const batch = requests.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(batch);
    results.push(...batchResults);
  }

  return results;
};
