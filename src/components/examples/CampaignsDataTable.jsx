'use client';
import React, {useState} from 'react';
import {Icon} from '@iconify/react';
import DataTable from '../ui/DataTable';
import ProgressBar, {StatusBadge, PerformanceBadge, AccountBadge} from '../ui/ProgressBar';

// Sample campaign data matching the original campaigns table
const sampleCampaigns = [
  {
    id: 1,
    name: 'Summer Sale 2024',
    account: 'Google Ads',
    status: 'Active',
    budget: 5000,
    spent: 3200,
    clicks: 15420,
    impressions: 245600,
    ctr: 6.28,
    conversion: 8.5,
    lastUpdated: new Date('2024-06-20'),
    performance: 'good',
  },
  {
    id: 2,
    name: 'Brand Awareness Campaign',
    account: 'Facebook Ads',
    status: 'Paused',
    budget: 3000,
    spent: 2800,
    clicks: 8930,
    impressions: 189200,
    ctr: 4.72,
    conversion: 5.2,
    lastUpdated: new Date('2024-06-18'),
    performance: 'average',
  },
  {
    id: 3,
    name: 'Holiday Collection Launch',
    account: 'TikTok Ads',
    status: 'Active',
    budget: 8000,
    spent: 1200,
    clicks: 4560,
    impressions: 98500,
    ctr: 4.63,
    conversion: 12.3,
    lastUpdated: new Date('2024-06-22'),
    performance: 'excellent',
  },
  {
    id: 4,
    name: 'Retargeting Campaign',
    account: 'Google Ads',
    status: 'Completed',
    budget: 2500,
    spent: 2500,
    clicks: 7820,
    impressions: 156400,
    ctr: 5.0,
    conversion: 9.8,
    lastUpdated: new Date('2024-06-15'),
    performance: 'good',
  },
  {
    id: 5,
    name: 'New Product Launch',
    account: 'Facebook Ads',
    status: 'Active',
    budget: 6000,
    spent: 4200,
    clicks: 12450,
    impressions: 287600,
    ctr: 4.33,
    conversion: 7.2,
    lastUpdated: new Date('2024-06-21'),
    performance: 'average',
  },
];

const CampaignsDataTable = () => {
  const [campaigns] = useState(sampleCampaigns);
  const [loading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Define columns exactly like the original campaigns table
  const columns = [
    {
      key: 'name',
      label: 'Campaign Name',
      render: (item) => <div className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">{item.name}</div>,
    },
    {
      key: 'account',
      label: 'Account',
      type: 'account',
      accountConfig: {
        'google ads': {color: 'bg-red-100 text-red-800', icon: 'logos:google'},
        'facebook ads': {color: 'bg-blue-100 text-blue-800', icon: 'logos:facebook'},
        'tiktok ads': {color: 'bg-gray-100 text-gray-800', icon: 'logos:tiktok-icon'},
      },
    },
    {
      key: 'status',
      label: 'Status',
      type: 'status',
      statusConfig: {
        active: {color: 'bg-green-100 text-green-800', icon: 'material-symbols:play-circle'},
        paused: {color: 'bg-yellow-100 text-yellow-800', icon: 'material-symbols:pause-circle'},
        completed: {color: 'bg-blue-100 text-blue-800', icon: 'material-symbols:check-circle'},
      },
    },
    {
      key: 'spent',
      label: 'Budget / Spent',
      type: 'progress',
      totalKey: 'budget',
      format: 'currency',
      currency: '$',
    },
    {
      key: 'performance',
      label: 'Performance',
      render: (item) => (
        <div className="space-y-2">
          <PerformanceBadge performance={item.performance} />
          <div className="text-xs text-gray-500">
            <div>CTR: {item.ctr}%</div>
            <div>Conv: {item.conversion}%</div>
          </div>
        </div>
      ),
    },
    {
      key: 'lastUpdated',
      label: 'Last Updated',
      render: (item) => (
        <div className="text-sm text-gray-600">
          {item.lastUpdated.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
          })}
        </div>
      ),
    },
  ];

  // Define actions exactly like the original campaigns table
  const actions = [
    {
      icon: 'material-symbols:edit',
      title: 'Edit',
      colorType: 'edit',
      onClick: (item) => console.log('Edit campaign:', item),
    },
    {
      icon: 'material-symbols:play-arrow',
      title: 'Play/Resume',
      colorType: 'view',
      onClick: (item) => console.log('Play campaign:', item),
    },
    {
      icon: 'material-symbols:delete',
      title: 'Delete',
      colorType: 'delete',
      onClick: (item) => console.log('Delete campaign:', item),
    },
    {
      icon: 'material-symbols:more-vert',
      title: 'More Actions',
      colorType: 'more',
      onClick: (item) => console.log('More actions:', item),
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Campaigns Overview"
        description="{total} campaigns found"
        data={campaigns}
        columns={columns}
        loading={loading}
        totalCount={campaigns.length}
        currentPage={currentPage}
        totalPages={Math.ceil(campaigns.length / perPage)}
        perPage={perPage}
        onPageChange={setCurrentPage}
        onPerPageChange={(newPerPage) => {
          setPerPage(newPerPage);
          setCurrentPage(1);
        }}
        onRefresh={() => {
          console.log('Refreshing campaigns...');
        }}
        showAddButton={true}
        addButtonText="Add Campaign"
        addButtonIcon="material-symbols:add"
        onAddClick={() => {
          console.log('Add new campaign clicked');
        }}
        emptyStateIcon="material-symbols:campaign"
        emptyStateTitle="No campaigns found"
        emptyStateDescription="Try adjusting your filters or search terms."
        actions={actions}
        searchable={true}
        searchPlaceholder="Search campaigns..."
        onSearch={(searchTerm) => {
          console.log('Search campaigns:', searchTerm);
          // Implement search logic here
        }}
      />
    </div>
  );
};

export default CampaignsDataTable;
