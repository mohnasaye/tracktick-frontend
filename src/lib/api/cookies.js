import Cookies from 'js-cookie';

// Cookie configuration
const COOKIE_CONFIG = {
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
  expires: 7,
};

const SESSION_COOKIE_CONFIG = {
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
};

// Cookie keys
export const COOKIE_KEYS = {
  ACCESS_TOKEN: 'authToken',
  USER: 'user',
};

// Cookie utilities
export const cookieUtils = {
  // Set authentication token with remember option
  setAuthToken: (token, remember = false) => {
    const config = remember ? COOKIE_CONFIG : SESSION_COOKIE_CONFIG;
    Cookies.set(COOKIE_KEYS.ACCESS_TOKEN, token, config);
  },

  // Get authentication token
  getAuthToken: () => {
    return Cookies.get(COOKIE_KEYS.ACCESS_TOKEN);
  },

  // Set refresh token with remember option
  setRefreshToken: (token, remember = false) => {
    const config = remember ? COOKIE_CONFIG : SESSION_COOKIE_CONFIG;
    Cookies.set(COOKIE_KEYS.REFRESH_TOKEN, token, config);
  },

  // Get refresh token
  getRefreshToken: () => {
    return Cookies.get(COOKIE_KEYS.REFRESH_TOKEN);
  },

  // Set user data with remember option
  setUser: (userData, remember = false) => {
    try {
      const userString = JSON.stringify(userData);
      const config = remember ? COOKIE_CONFIG : SESSION_COOKIE_CONFIG;
      Cookies.set(COOKIE_KEYS.USER, userString, config);
    } catch (error) {
      console.error('Error setting user cookie:', error);
    }
  },

  // Get user data
  getUser: () => {
    try {
      const userString = Cookies.get(COOKIE_KEYS.USER);
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      console.error('Error parsing user cookie:', error);
      return null;
    }
  },

  removeAuthToken: () => {
    Cookies.remove(COOKIE_KEYS.ACCESS_TOKEN, { path: '/' });
  },

  // Remove user data
  removeUser: () => {
    Cookies.remove(COOKIE_KEYS.USER, { path: '/' });
  },

  // Clear all auth cookies
  clearAuthCookies: () => {
    cookieUtils.removeAuthToken();
    cookieUtils.removeUser();
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = cookieUtils.getAuthToken();
    const user = cookieUtils.getUser();
    return Boolean(token && user);
  },

  isPersistentLogin: () => {
    const authCookie = Cookies.get(COOKIE_KEYS.ACCESS_TOKEN);
    if (!authCookie) return false;

    const cookieString = document.cookie;
    return (
      cookieString.includes(`${COOKIE_KEYS.ACCESS_TOKEN}=`) &&
      cookieString.includes('expires=')
    );
  },

  // Set cookie with custom config
  setCookie: (key, value, config = {}) => {
    const finalConfig = { ...COOKIE_CONFIG, ...config };
    Cookies.set(key, value, finalConfig);
  },

  // Get cookie
  getCookie: (key) => {
    return Cookies.get(key);
  },

  // Remove cookie
  removeCookie: (key, path = '/') => {
    Cookies.remove(key, { path });
  },

  // Get all cookies
  getAllCookies: () => {
    return Cookies.get();
  },
};
