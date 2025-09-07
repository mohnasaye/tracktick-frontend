'use client';
import React from 'react';
import {Icon} from '@iconify/react';

const ProgressBar = ({
  current,
  total,
  currentLabel = 'Current',
  totalLabel = 'Total',
  showLabels = true,
  showPercentage = true,
  format = 'number',
  currency = '$',
  className = '',
  colorConfig = null,
}) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  const isOverBudget = percentage > 100;

  // Default color configuration
  const defaultColorConfig = {
    normal: 'bg-green-500',
    warning: 'bg-yellow-500', // 80%+
    danger: 'bg-red-500', // 100%+
  };

  const colors = colorConfig || defaultColorConfig;

  const getProgressColor = () => {
    if (isOverBudget) return colors.danger;
    if (percentage > 80) return colors.warning;
    return colors.normal;
  };

  const formatValue = (value) => {
    if (format === 'currency') {
      return `${currency}${value.toLocaleString()}`;
    }
    if (format === 'percentage') {
      return `${value.toFixed(1)}%`;
    }
    return value.toLocaleString();
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabels && (
        <div className="flex justify-between text-xs mb-1">
          <span className="font-medium">{formatValue(current)}</span>
          <span className="text-gray-500">{formatValue(total)}</span>
        </div>
      )}

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`} style={{width: `${Math.min(percentage, 100)}%`}} />
      </div>

      {showPercentage && <div className="text-xs text-gray-500 mt-1">{percentage.toFixed(1)}% used</div>}
    </div>
  );
};

// Badge components to match the campaigns table
export const StatusBadge = ({status, customConfig = null}) => {
  const defaultStatusConfig = {
    active: {
      color: 'bg-green-100 text-green-800',
      icon: 'material-symbols:play-circle',
    },
    inactive: {
      color: 'bg-red-100 text-red-800',
      icon: 'material-symbols:pause-circle',
    },
    paused: {
      color: 'bg-yellow-100 text-yellow-800',
      icon: 'material-symbols:pause-circle',
    },
    completed: {
      color: 'bg-blue-100 text-blue-800',
      icon: 'material-symbols:check-circle',
    },
    pending: {
      color: 'bg-gray-100 text-gray-800',
      icon: 'material-symbols:pending',
    },
  };

  const statusConfig = customConfig || defaultStatusConfig;
  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
      {config.icon && <Icon icon={config.icon} className="text-sm" />}
      {status}
    </span>
  );
};

export const PerformanceBadge = ({performance, customConfig = null}) => {
  const defaultPerformanceConfig = {
    excellent: {color: 'bg-green-100 text-green-800', text: 'Excellent'},
    good: {color: 'bg-blue-100 text-blue-800', text: 'Good'},
    average: {color: 'bg-yellow-100 text-yellow-800', text: 'Average'},
    poor: {color: 'bg-red-100 text-red-800', text: 'Poor'},
  };

  const performanceConfig = customConfig || defaultPerformanceConfig;
  const config = performanceConfig[performance?.toLowerCase()] || performanceConfig.average;

  return <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>{config.text || performance}</span>;
};

export const AccountBadge = ({account, customConfig = null}) => {
  const defaultAccountConfig = {
    'google ads': {color: 'bg-red-100 text-red-800', icon: 'logos:google'},
    'facebook ads': {
      color: 'bg-blue-100 text-blue-800',
      icon: 'logos:facebook',
    },
    'tiktok ads': {
      color: 'bg-gray-100 text-gray-800',
      icon: 'logos:tiktok-icon',
    },
  };

  const accountConfig = customConfig || defaultAccountConfig;
  const config = accountConfig[account?.toLowerCase()] || {
    color: 'bg-gray-100 text-gray-800',
    icon: 'material-symbols:ads-click',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
      {config.icon && <Icon icon={config.icon} className="text-sm" />}
      {account}
    </span>
  );
};

export default ProgressBar;
