'use client';
import React, {useState, useMemo, useEffect, useCallback} from 'react';
import {useReactTable, getCoreRowModel, getFilteredRowModel, getSortedRowModel, flexRender} from '@tanstack/react-table';
import {Icon} from '@iconify/react';
import {abTestingService, campaignsService} from '@/lib/api';
import DataTable from './ui/DataTable';

// Simple date formatting function
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
};

// Transform API data to match table structure
const transformABTestingData = (apiData) => {
  if (!apiData || !Array.isArray(apiData)) return [];
  return apiData.map((item) => ({
    id: item.id,
    name: item.name,
    url: item.url,
    clicks: item.stats?.clicks || 0,
    conversions: item.stats?.conversions || 0,
    impressions: item.stats?.impressions || 0,
    cost: item.stats?.cost || 0,
    revenue: item.stats?.revenue || 0,
    conversion_rate: item.stats?.conversion_rate || 0,
    roi: item.stats?.roi || 0,
    created_at: item.created_at,
    updated_at: item.updated_at,
  }));
};

const ABTestingTable = () => {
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
  const [selectedCampaignId, setSelectedCampaignId] = useState('');
  const [campaigns, setCampaigns] = useState([]);
  const [campaignsLoading, setCampaignsLoading] = useState(false);

  // Function to fetch campaigns
  const fetchCampaigns = useCallback(async () => {
    try {
      setCampaignsLoading(true);

      const response = await campaignsService.getCampaigns({
        limit: 100,
      });

      if (response.error === false && response.data) {
        setCampaigns(response.data.data || []);
      } else {
        console.error('API returned error:', response);
      }
    } catch (err) {
      console.error('Error fetching campaigns:', err);
    } finally {
      setCampaignsLoading(false);
    }
  }, []);

  // Function to fetch AB testing data
  const fetchABTestingData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (!selectedCampaignId) {
        setData([]);
        setLoading(false);
        return;
      }

      const response = await abTestingService.getABTestingData(selectedCampaignId, {
        limit: pagination.itemsPerPage,
      });

      if (response.error === false && response.data) {
        const transformedData = transformABTestingData(response.data);
        setData(transformedData);

        setPagination((prev) => ({
          ...prev,
          totalItems: response.data.length,
        }));
      } else {
        console.error('API returned error:', response);
        setError('Failed to fetch AB testing data');
      }
    } catch (err) {
      console.error('Error fetching AB testing data:', err);
      let errorMessage = 'Failed to fetch AB testing data. Please try again.';

      if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (err.message.includes('CORS')) {
        errorMessage = 'CORS error. Please check API configuration.';
      } else if (err.response?.status === 404) {
        errorMessage = 'AB Testing endpoint not found.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [selectedCampaignId, pagination.itemsPerPage]);

  // Function to refresh data
  const refreshData = () => {
    fetchABTestingData();
  };

  // Function to handle campaign ID change
  const handleCampaignIdChange = (e) => {
    setSelectedCampaignId(e.target.value);
  };

  // Function to handle search
  const handleSearch = (value) => {
    setGlobalFilter(value);
  };

  // Columns definition for the table
  const columns = useMemo(
    () => [
      {
        key: 'name',
        label: 'Name',
        sortable: true,
      },
      {
        key: 'url',
        label: 'URL',
        render: (item) => (
          <div className="text-sm text-gray-600 max-w-48 truncate">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline">
              {item.url}
            </a>
          </div>
        ),
      },
      {
        key: 'clicks',
        label: 'Clicks',
        type: 'number',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600 font-medium">{item.clicks?.toLocaleString() || '0'}</div>,
      },
      {
        key: 'conversions',
        label: 'Conversions',
        type: 'number',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600 font-medium">{item.conversions?.toLocaleString() || '0'}</div>,
      },
      {
        key: 'impressions',
        label: 'Impressions',
        type: 'number',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600 font-medium">{item.impressions?.toLocaleString() || '0'}</div>,
      },
      {
        key: 'cost',
        label: 'Cost',
        type: 'currency',
        currencyKey: 'currency',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600 font-medium">${item.cost?.toFixed(2) || '0.00'}</div>,
      },
      {
        key: 'revenue',
        label: 'Revenue',
        type: 'currency',
        currencyKey: 'currency',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600 font-medium">${item.revenue?.toFixed(2) || '0.00'}</div>,
      },
      {
        key: 'conversion_rate',
        label: 'Conversion Rate',
        type: 'progress',
        totalKey: 'total',
        format: 'percentage',
        showLabels: false,
        showPercentage: true,
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600">{item.conversion_rate ? `${item.conversion_rate.toFixed(2)}%` : '0%'}</div>,
      },
      {
        key: 'roi',
        label: 'ROI',
        type: 'progress',
        totalKey: 'total',
        format: 'percentage',
        showLabels: false,
        showPercentage: true,
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600">{item.roi ? `${item.roi.toFixed(2)}%` : '0%'}</div>,
      },
      {
        key: 'created_at',
        label: 'Created At',
        type: 'date',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600">{formatDate(item.created_at)}</div>,
      },
      {
        key: 'updated_at',
        label: 'Updated At',
        type: 'date',
        sortable: true,
        render: (item) => <div className="text-sm text-gray-600">{formatDate(item.updated_at)}</div>,
      },
    ],
    []
  );

  // Fetch campaigns on component mount
  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  // Fetch data when campaign ID changes
  useEffect(() => {
    if (selectedCampaignId) {
      fetchABTestingData();
    }
  }, [selectedCampaignId, fetchABTestingData]);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!globalFilter) return data;

    return data.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(globalFilter.toLowerCase())));
  }, [data, globalFilter]);

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center">
          <Icon icon="solar:warning-circle-bold-duotone" className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Error Loading Data</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <Icon icon="solar:refresh-bold-duotone" className="mr-2 h-4 w-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Campaign Selection */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="flex-1">
            <label htmlFor="campaignId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Campaign
            </label>
            <select
              id="campaignId"
              value={selectedCampaignId}
              onChange={handleCampaignIdChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              disabled={campaignsLoading}>
              <option value="">Select a campaign to view AB Testing data</option>
              {campaigns.map((campaign) => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name} - {campaign.plan?.title || 'No Plan'} ({campaign.trafficType || 'Unknown'})
                </option>
              ))}
            </select>
            {campaignsLoading && (
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                <Icon icon="solar:refresh-bold-duotone" className="animate-spin h-4 w-4" />
                Loading campaigns...
              </div>
            )}
          </div>
          <button
            onClick={refreshData}
            disabled={!selectedCampaignId || loading}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
            <Icon icon="solar:refresh-bold-duotone" className="mr-2 h-4 w-4" />
            {loading ? 'Loading...' : 'Load Data'}
          </button>
        </div>
      </div>

      {/* Data Table */}
      {selectedCampaignId && (
        <DataTable
          title="AB Testing Data"
          description={`Showing AB testing data for campaign: ${selectedCampaignId}`}
          data={filteredData}
          columns={columns}
          loading={loading}
          totalCount={filteredData.length}
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          perPage={pagination.itemsPerPage}
          onRefresh={refreshData}
          showAddButton={false}
          searchable={true}
          searchValue={globalFilter}
          onSearch={handleSearch}
          searchPlaceholder="Search AB testing data..."
          emptyStateIcon="solar:chart-2-bold-duotone"
          emptyStateTitle="No AB Testing Data"
          emptyStateDescription="Select a campaign above to view AB testing data"
        />
      )}

      {/* Empty State when no campaign is selected */}
      {!selectedCampaignId && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-12">
          <div className="text-center">
            <Icon icon="solar:chart-2-bold-duotone" className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Campaign Selected</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Select a campaign from the dropdown above to view AB testing data and performance metrics.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ABTestingTable;
