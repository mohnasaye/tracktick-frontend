import React from 'react';
import { Icon } from '@iconify/react';

const CampaignMetrics = ({ campaigns }) => {
  // Calculate aggregate metrics
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter(c => c.status === 'Active').length;
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
  const avgCTR = campaigns.length ? (totalClicks / totalImpressions * 100) : 0;
  const avgConversion = campaigns.length ? 
    campaigns.reduce((sum, c) => sum + c.conversion, 0) / campaigns.length : 0;

  const metrics = [
    {
      title: 'Total Campaigns',
      value: totalCampaigns,
      icon: 'material-symbols:campaign',
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Active Campaigns',
      value: activeCampaigns,
      icon: 'material-symbols:play-circle',
      color: 'bg-green-500',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Total Budget',
      value: `$${totalBudget.toLocaleString()}`,
      icon: 'material-symbols:account-balance-wallet',
      color: 'bg-purple-500',
      change: '+15%',
      changeType: 'positive'
    },
    {
      title: 'Total Spent',
      value: `$${totalSpent.toLocaleString()}`,
      icon: 'material-symbols:trending-up',
      color: 'bg-orange-500',
      change: '+23%',
      changeType: 'positive'
    },
    {
      title: 'Avg CTR',
      value: `${avgCTR.toFixed(2)}%`,
      icon: 'material-symbols:ads-click',
      color: 'bg-teal-500',
      change: '-2%',
      changeType: 'negative'
    },
    {
      title: 'Avg Conversion',
      value: `${avgConversion.toFixed(1)}%`,
      icon: 'material-symbols:conversion-path',
      color: 'bg-indigo-500',
      change: '+5%',
      changeType: 'positive'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-1">
                {metric.title}
              </p>
              <p className="text-2xl font-bold text-gray-900 mb-2">
                {metric.value}
              </p>
              <div className="flex items-center gap-1">
                <Icon
                  icon={
                    metric.changeType === 'positive'
                      ? 'material-symbols:trending-up'
                      : 'material-symbols:trending-down'
                  }
                  className={`text-sm ${
                    metric.changeType === 'positive'
                      ? 'text-green-500'
                      : 'text-red-500'
                  }`}
                />
                <span
                  className={`text-sm font-medium ${
                    metric.changeType === 'positive'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {metric.change}
                </span>
                <span className="text-sm text-gray-500">vs last month</span>
              </div>
            </div>
            <div
              className={`${metric.color} p-3 rounded-lg text-white`}
            >
              <Icon icon={metric.icon} className="text-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CampaignMetrics;
