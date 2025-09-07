export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL,
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  CACHE_TTL: 5 * 60 * 1000, // 5 minutes
};

export const API_BASES = {
  DEFAULT: process.env.NEXT_PUBLIC_API_URL,
  USER_V1: process.env.NEXT_PUBLIC_USER_API_V1,
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/user/profile',
  },
  EMAIL_VERIFICATION: {
    SEND: '/api/v1/verify-email/send',
    VERIFY: '/api/v1/verify-email/verify',
  },
  COUNTRIES: '/api/v1/country',
  PLANS: '/api/v1/plans',
  TRAFFIC_SOURCES: '/trafficSources',
  CHECKOUTS: {
    PLAN: '/api/v1/checkouts/plan',
    WALLET: '/api/v1/checkouts/wallet',
  },
  WALLETS: '/api/v1/wallets',
  SUBSCRIPTIONS: '/api/v1/subscriptions',
  GOOGLE_ADS: {
    CONNECT: '/api/v1/google-ads/connect',
    AD_ACCOUNTS: '/ad-accounts',
    MANAGERS: '/api/v1/google-ads/:adAccountId/managers',
  },
  CAMPAIGNS: '/campaigns',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
};

export const REQUEST_HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
};

export const CONTENT_TYPES = {
  JSON: 'application/json',
  FORM_DATA: 'multipart/form-data',
  URL_ENCODED: 'application/x-www-form-urlencoded',
};

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Internal server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UPLOAD_ERROR: 'Failed to upload file. Please try again.',
  TIMEOUT_ERROR: 'Request timeout. Please try again.',
};

export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in.',
  LOGOUT: 'Successfully logged out.',
  REGISTER: 'Account created successfully.',
};
