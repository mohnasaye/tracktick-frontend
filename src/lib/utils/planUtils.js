import { BILLING_CYCLES } from '../constants/plans';

/**
 * Format price with currency symbol
 * @param {number} price - The price to format
 * @param {string} currency - The currency code (default: 'usd')
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = 'usd') => {
  if (price === 0) return 'Free';

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(price);
};

/**
 * Format usage limits with proper units
 * @param {number|null} limit - The limit to format
 * @param {string} type - The type of limit for context
 * @returns {string} Formatted limit string
 */
export const formatLimit = (limit, type = '') => {
  if (limit === null || limit === undefined) return 'Unlimited';
  if (limit === 0) return type === 'domains' ? 'None' : '0';

  if (limit >= 1000000) {
    return `${(limit / 1000000).toFixed(1).replace('.0', '')}M`;
  } else if (limit >= 1000) {
    return `${(limit / 1000).toFixed(0)}K`;
  }

  return limit.toString();
};

/**
 * Calculate yearly discount percentage
 * @param {number} monthlyPrice - Monthly price
 * @param {number} yearlyPrice - Yearly price
 * @returns {number} Discount percentage
 */
export const calculateYearlyDiscount = (monthlyPrice, yearlyPrice) => {
  if (monthlyPrice === 0 || yearlyPrice === 0) return 0;
  const expectedYearlyPrice = monthlyPrice * 12;
  return Math.round(
    ((expectedYearlyPrice - yearlyPrice) / expectedYearlyPrice) * 100
  );
};

/**
 * Get the most popular plan from plans array
 * @param {Array} plans - Array of plan objects
 * @returns {Object|null} Popular plan or null
 */
export const getPopularPlan = (plans) => {
  return plans.find((plan) => plan.is_popular) || null;
};

/**
 * Get feature list for a plan with icons and categories
 * @param {Object} plan - Plan object
 * @returns {Array} Array of feature objects with icons
 */
export const getFeatureList = (plan) => {
  const features = [];

  // Usage limits with icons
  if (plan.visits_limit) {
    features.push(`📊 ${formatLimit(plan.visits_limit)} visits/month`);
  }
  if (plan.conversions_limit) {
    features.push(
      `🎯 ${formatLimit(plan.conversions_limit)} conversions/month`
    );
  }
  if (plan.campaigns_limit) {
    features.push(`🚀 ${formatLimit(plan.campaigns_limit)} campaigns`);
  }
  if (plan.domains_limit > 0) {
    features.push(
      `🌐 ${plan.domains_limit} custom domain${
        plan.domains_limit > 1 ? 's' : ''
      }`
    );
  }
  if (plan.users_limit > 1) {
    features.push(`👥 ${plan.users_limit} team members`);
  }

  // Premium features with icons
  if (plan.custom_domains) features.push('🔗 Custom domains');
  if (plan.api_access) features.push('⚡ API access');
  if (plan.advanced_reports) features.push('📈 Advanced analytics');
  if (plan.fraud_protection) features.push('🛡️ Fraud protection');
  if (plan.dedicated_support) features.push('🎧 Dedicated support');
  if (plan.white_label) features.push('🏷️ White label branding');
  if (plan.postback_urls) features.push('🔄 Postback URLs');
  if (plan.cost_tracking) features.push('💰 Cost tracking');
  if (plan.audience_discovery) features.push('🔍 Audience insights');

  return features;
};

/**
 * Get price for specific billing cycle
 * @param {Object} plan - Plan object
 * @param {string} billingCycle - 'monthly' or 'yearly'
 * @returns {number} Price for the billing cycle
 */
export const getPriceForBillingCycle = (plan, billingCycle) => {
  return billingCycle === BILLING_CYCLES.YEARLY
    ? plan.price_yearly
    : plan.price_monthly;
};

/**
 * Sort plans by sort_order
 * @param {Array} plans - Array of plan objects
 * @returns {Array} Sorted plans array
 */
export const sortPlans = (plans) => {
  return [...plans].sort((a, b) => a.sort_order - b.sort_order);
};

/**
 * Filter active plans
 * @param {Array} plans - Array of plan objects
 * @returns {Array} Active plans only
 */
export const getActivePlans = (plans) => {
  return plans.filter((plan) => plan.is_active);
};

/**
 * Get plans for landing page (typically 3-4 key plans)
 * @param {Array} plans - Array of plan objects
 * @returns {Array} Filtered plans for landing page
 */
export const getLandingPagePlans = (plans) => {
  const activePlans = getActivePlans(plans);
  const sortedPlans = sortPlans(activePlans);

  // Return first 4 plans or all if less than 4
  return sortedPlans.slice(0, 4);
};

/**
 * Check if plan has trial period
 * @param {Object} plan - Plan object
 * @returns {boolean} True if plan has trial
 */
export const hasTrial = (plan) => {
  return plan.has_trial_period && plan.trial_days > 0;
};

/**
 * Get trial text for plan
 * @param {Object} plan - Plan object
 * @returns {string} Trial text or empty string
 */
export const getTrialText = (plan) => {
  if (!hasTrial(plan)) return '';
  return `${plan.trial_days}-day free trial`;
};
