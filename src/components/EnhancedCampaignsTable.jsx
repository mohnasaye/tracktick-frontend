'use client';
import React, {useState, useMemo, useEffect, useCallback} from 'react';
import {useReactTable, getCoreRowModel, getFilteredRowModel, getSortedRowModel, flexRender} from '@tanstack/react-table';
import {Icon} from '@iconify/react';
import CampaignMetrics from './CampaignMetrics';
import ExportButton from './ExportButton';
import AddCampaignDialog from './AddCampaignDialog';
import {campaignsService} from '@/lib/api';

// Simple date formatting function
const formatDate = (date) => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
};

// Transform API data to match table structure
const transformCampaignData = (apiData) => {
  if (!apiData || !Array.isArray(apiData)) return [];
  return apiData.map((campaign) => ({
    id: campaign.id,
    name: campaign.name,
    account: campaign.plan?.title || 'Unknown',
    status: 'Active', // Default status since API doesn't provide it
    budget: 0, // Default values since API doesn't provide these
    spent: 0,
    clicks: 0,
    impressions: 0,
    ctr: 0,
    conversion: 0,
    lastUpdated: new Date(campaign.updated_at),
    performance: 'good', // Default performance
    // Additional API fields
    external_id: campaign.external_id,
    tracking_url: campaign.tracking_url,
    costModel: campaign.costModel,
    trafficType: campaign.trafficType,
    plan: campaign.plan,
    // Campaign data for editing
    offers: campaign.offers || [],
    traffic_source: campaign.traffic_source || {},
    landers: campaign.landers || [],
    start_date: campaign.start_date,
    end_date: campaign.end_date,
    status: campaign.status,
  }));
};

const AccountBadge = ({account}) => {
  const accountConfig = {
    'Google Ads': {color: 'bg-red-100 text-red-800', icon: 'logos:google'},
    'Facebook Ads': {
      color: 'bg-blue-100 text-blue-800',
      icon: 'logos:facebook',
    },
    'TikTok Ads': {
      color: 'bg-gray-100 text-gray-800',
      icon: 'logos:tiktok-icon',
    },
  };

  const config = accountConfig[account] || {
    color: 'bg-gray-100 text-gray-800',
    icon: 'material-symbols:ads-click',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
      <Icon icon={config.icon} className="text-sm" />
      {account}
    </span>
  );
};

const EnhancedCampaignsTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 25,
  });
  const [globalFilter, setGlobalFilter] = useState('');
  const [accountFilter, setAccountFilter] = useState('');
  const [trafficTypeFilter, setTrafficTypeFilter] = useState('');
  const [isAddCampaignOpen, setIsAddCampaignOpen] = useState(false);
  const [isEditCampaignOpen, setIsEditCampaignOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [isEditLoading, setIsEditLoading] = useState(false);

  // Function to fetch campaigns
  const fetchCampaigns = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await campaignsService.getCampaigns({
        limit: pagination.itemsPerPage,
        page: pagination.currentPage,
      });

      if (response.error === false && response.data) {
        const transformedData = transformCampaignData(response.data.data);
        setData(transformedData);

        setPagination((prev) => ({
          ...prev,
          totalPages: response.data.last_page,
          totalItems: response.data.total,
          itemsPerPage: response.data.per_page,
        }));
      } else {
        console.error('API returned error:', response);
        setError('Failed to fetch campaigns data');
      }
    } catch (err) {
      console.error('Error fetching campaigns:', err);
      let errorMessage = 'Failed to fetch campaigns. Please try again.';

      if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (err.message.includes('CORS')) {
        errorMessage = 'CORS error. Please check API configuration.';
      } else if (err.response?.status === 404) {
        errorMessage = 'Campaigns endpoint not found.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [pagination.itemsPerPage, pagination.currentPage]);

  // Function to fetch specific campaign by ID
  const fetchCampaignById = useCallback(async (campaignId) => {
    try {
      setIsEditLoading(true);

      const response = await campaignsService.getCampaignById(campaignId);

      if (response.error === false && response.data) {
        return response.data;
      } else {
        console.error('API returned error:', response);
        throw new Error(response.message || 'Failed to fetch campaign data');
      }
    } catch (err) {
      console.error('Error fetching campaign:', err);
      let errorMessage = 'Failed to fetch campaign data. Please try again.';

      if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (err.message.includes('CORS')) {
        errorMessage = 'CORS error. Please check API configuration.';
      } else if (err.response?.status === 404) {
        errorMessage = 'Campaign not found.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }

      throw new Error(errorMessage);
    } finally {
      setIsEditLoading(false);
    }
  }, []);

  // Function to handle edit campaign
  const handleEditCampaign = useCallback(
    async (campaign) => {
      try {
        setSelectedCampaign(campaign);
        setIsEditCampaignOpen(true);

        // Fetch fresh campaign data from API
        const freshCampaignData = await fetchCampaignById(campaign.id);
        setSelectedCampaign(freshCampaignData);
      } catch (err) {
        console.error('Error fetching campaign data:', err);
        // Show error but still open dialog with existing data
        setSelectedCampaign(campaign);
        setIsEditCampaignOpen(true);
      }
    },
    [fetchCampaignById]
  );

  // Function to refresh data
  const refreshData = () => {
    fetchCampaigns();
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Campaign Name',
        cell: ({row}) => <div className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">{row.getValue('name')}</div>,
      },
      {
        accessorKey: 'account',
        header: 'Plan',
        cell: ({row}) => <AccountBadge account={row.getValue('account')} />,
      },
      {
        accessorKey: 'trafficType',
        header: 'Traffic Type',
        cell: ({row}) => (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {row.getValue('trafficType')}
          </span>
        ),
      },
      {
        accessorKey: 'costModel',
        header: 'Cost Model',
        cell: ({row}) => (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {row.getValue('costModel')}
          </span>
        ),
      },
      {
        accessorKey: 'tracking_url',
        header: 'Tracking URL',
        cell: ({row}) => (
          <div className="text-sm text-gray-600 max-w-32 truncate">
            <a
              href={row.getValue('tracking_url')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline">
              {row.getValue('tracking_url')}
            </a>
          </div>
        ),
      },
      {
        accessorKey: 'lastUpdated',
        header: 'Last Updated',
        cell: ({row}) => <div className="text-sm text-gray-600">{formatDate(row.getValue('lastUpdated'))}</div>,
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({row}) => (
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleEditCampaign(row.original)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Icon icon="material-symbols:edit" className="text-lg" />
            </button>
            <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
              <Icon icon="material-symbols:play-arrow" className="text-lg" />
            </button>
            <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <Icon icon="material-symbols:delete" className="text-lg" />
            </button>
            <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
              <Icon icon="material-symbols:more-vert" className="text-lg" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  // Fetch campaigns data from API
  useEffect(() => {
    fetchCampaigns();
  }, [pagination.currentPage, pagination.itemsPerPage, fetchCampaigns]);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesGlobal =
        globalFilter === '' ||
        item.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.account.toLowerCase().includes(globalFilter.toLowerCase());

      const matchesAccount = accountFilter === '' || item.account === accountFilter;
      const matchesTrafficType = trafficTypeFilter === '' || item.trafficType === trafficTypeFilter;

      return matchesGlobal && matchesAccount && matchesTrafficType;
    });
  }, [data, globalFilter, accountFilter, trafficTypeFilter]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    pageCount: pagination.totalPages,
  });

  return (
    <div className="space-y-6">
      {/* Campaign Metrics */}
      <CampaignMetrics campaigns={filteredData} />

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Campaigns Overview</h1>
            <p className="text-gray-600 mt-1">
              {loading ? 'Loading...' : `${pagination.totalItems} campaign${pagination.totalItems !== 1 ? 's' : ''} found`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative">
              <Icon icon="material-symbols:search" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full sm:w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Account Filter */}
            <div className="relative">
              <select
                value={accountFilter}
                onChange={(e) => setAccountFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer">
                <option value="">All Plans</option>
                <option value="Google Ads">Google Ads</option>
                <option value="Facebook Ads">Facebook Ads</option>
                <option value="TikTok Ads">TikTok Ads</option>
              </select>
              <Icon
                icon="material-symbols:keyboard-arrow-down"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {/* Traffic Type Filter */}
            <div className="relative">
              <select
                value={trafficTypeFilter}
                onChange={(e) => setTrafficTypeFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer">
                <option value="">All Traffic Types</option>
                <option value="social">Social</option>
                <option value="search">Search</option>
                <option value="native">Native</option>
              </select>
              <Icon
                icon="material-symbols:keyboard-arrow-down"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {/* Export Button */}
            <ExportButton data={filteredData} filename="campaigns" />

            {/* Add Campaign Button */}
            <button
              onClick={() => setIsAddCampaignOpen(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 whitespace-nowrap">
              <Icon icon="material-symbols:add" className="text-lg" />
              Add Campaign
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="text-center py-16">
              <div className="flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <Icon icon="material-symbols:sync" className="text-gray-400 text-4xl animate-spin" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Loading campaigns...</h3>
                <p className="text-gray-500">Please wait while we fetch your data.</p>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <div className="flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                  <Icon icon="material-symbols:error" className="text-red-400 text-4xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Error loading campaigns</h3>
                <p className="text-gray-500 mb-8 text-center max-w-md">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                  <Icon icon="material-symbols:refresh" className="text-lg" />
                  Try Again
                </button>
              </div>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b border-gray-200">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="text-left py-4 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={header.column.getToggleSortingHandler()}>
                        <div className="flex items-center gap-2">
                          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <Icon
                              icon={
                                header.column.getIsSorted()
                                  ? header.column.getIsSorted() === 'desc'
                                    ? 'material-symbols:keyboard-arrow-down'
                                    : 'material-symbols:keyboard-arrow-up'
                                  : 'material-symbols:swap-vert'
                              }
                              className="text-gray-400 text-sm"
                            />
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="text-center py-16">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                          <Icon icon="material-symbols:campaign" className="text-gray-400 text-4xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No campaigns found</h3>
                        <p className="text-gray-500 mb-8 text-center max-w-md">Try adjusting your filters or search terms.</p>
                        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                          <Icon icon="material-symbols:add" className="text-lg" />
                          Connect Account
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="py-4 px-4">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {!loading && !error && filteredData.length > 0 && (
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>
                Showing {pagination.currentPage === 1 ? 1 : (pagination.currentPage - 1) * pagination.itemsPerPage + 1} to{' '}
                {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} of {pagination.totalItems} results
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPagination((prev) => ({...prev, currentPage: 1}))}
                disabled={pagination.currentPage === 1}
                className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed">
                <Icon icon="material-symbols:first-page" className="text-lg" />
              </button>
              <button
                onClick={() => setPagination((prev) => ({...prev, currentPage: prev.currentPage - 1}))}
                disabled={pagination.currentPage === 1}
                className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed">
                <Icon icon="material-symbols:chevron-left" className="text-lg" />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({length: pagination.totalPages}, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPagination((prev) => ({...prev, currentPage: i + 1}))}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      i + 1 === pagination.currentPage ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                    }`}>
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setPagination((prev) => ({...prev, currentPage: prev.currentPage + 1}))}
                disabled={pagination.currentPage === pagination.totalPages}
                className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed">
                <Icon icon="material-symbols:chevron-right" className="text-lg" />
              </button>
              <button
                onClick={() => setPagination((prev) => ({...prev, currentPage: pagination.totalPages}))}
                disabled={pagination.currentPage === pagination.totalPages}
                className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed">
                <Icon icon="material-symbols:last-page" className="text-lg" />
              </button>
            </div>
          </div>
        )}

        {/* Add Campaign Dialog */}
        <AddCampaignDialog isOpen={isAddCampaignOpen} onClose={() => setIsAddCampaignOpen(false)} onSuccess={refreshData} />

        {/* Edit Campaign Dialog */}
        <AddCampaignDialog
          isOpen={isEditCampaignOpen}
          onClose={() => {
            setIsEditCampaignOpen(false);
            setSelectedCampaign(null);
            setIsEditLoading(false);
          }}
          onSuccess={refreshData}
          mode="edit"
          campaignData={selectedCampaign}
          isLoading={isEditLoading}
        />
      </div>
    </div>
  );
};

export default EnhancedCampaignsTable;
