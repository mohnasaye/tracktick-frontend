// Main API exports for easy importing
export {default as apiClient} from './client';

// Services
export {authService} from './auth';
export {countriesService} from './countries';
export {plansService} from './plans';
export {checkoutService} from './checkout';
export {walletService} from './wallet';
export {subscriptionsService} from './subscriptions';
export {otpService} from './otp';
export {googleAdsService} from './googleAds';
export {campaignsService} from './campaigns';
export {abTestingService} from './abTesting';

// Utilities
export * from './utils';
export {cookieUtils} from './cookies';

// Re-export commonly used functions
export {
  formatApiError,
  transformRequestData,
  createQueryString,
  downloadFile,
  uploadFileWithProgress,
  retryApiCall,
  formatDateForApi,
  parseApiDate,
  validateFile,
  batchApiRequests,
} from './utils';
