'use client';
import React from 'react';
import { BILLING_CYCLES } from '../../lib/constants/plans';

const PricingToggle = ({
  billingCycle,
  onToggle,
  showDiscount = true,
  maxDiscount = 0,
  className = '',
}) => {
  const isYearly = billingCycle === BILLING_CYCLES.YEARLY;

  const handleToggle = () => {
    const newCycle = isYearly ? BILLING_CYCLES.MONTHLY : BILLING_CYCLES.YEARLY;
    onToggle(newCycle);
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="flex items-center bg-white rounded-full p-1 shadow-lg border-2 border-gray-100">
        <span
          className={`px-6 py-3 text-sm font-bold transition-all duration-300 rounded-full cursor-pointer ${
            !isYearly
              ? 'text-white bg-gradient-to-r from-green-500 to-green-600 shadow-md'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={handleToggle}
        >
          Monthly
        </span>

        <span
          className={`px-6 py-3 text-sm font-bold transition-all duration-300 rounded-full cursor-pointer ${
            isYearly
              ? 'text-white bg-gradient-to-r from-green-500 to-green-600 shadow-md'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={handleToggle}
        >
          Yearly
        </span>
      </div>

      {showDiscount && maxDiscount > 0 && isYearly && (
        <div className="ml-4 flex items-center">
          <span className="text-sm font-bold text-green-600 bg-green-100 px-3 py-2 rounded-full shadow-sm">
            🎉 Save up to {maxDiscount}%
          </span>
        </div>
      )}
    </div>
  );
};

export default PricingToggle;
