import axios from 'axios';
import {API_CONFIG, REQUEST_HEADERS, CONTENT_TYPES, HTTP_STATUS} from './config.js';
import {cookieUtils} from './cookies';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    [REQUEST_HEADERS.CONTENT_TYPE]: CONTENT_TYPES.JSON,
    Accept: 'application/json',
  },
  withCredentials: false,
});

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = cookieUtils.getAuthToken();
      if (token) {
        config.headers[REQUEST_HEADERS.AUTHORIZATION] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ERR_NETWORK' || error.message.includes('CORS')) {
      console.error('CORS Error:', error);
    }

    if (error.response?.status === HTTP_STATUS.UNAUTHORIZED) {
      if (typeof window !== 'undefined') {
        cookieUtils.clearAuthCookies();
      }
    }

    if (error.response?.status === HTTP_STATUS.FORBIDDEN) {
      if (typeof window !== 'undefined') {
        // window.location.href = '/access-denied';
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
