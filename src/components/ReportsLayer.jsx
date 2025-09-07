'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {campaignsService} from '@/lib/api';
import DataTable from './ui/DataTable';
import ExportButton from './ExportButton';

const ReportsLayer = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 25,
  });

  // Fetch campaign metrics data
  const fetchData = async (page = 1, limit = 25) => {
    try {
      setLoading(true);
      setError('');
      const response = await campaignsService.getCampaignMetrics({page, limit});

      if (response.error === false && response.data) {
        const campaignsData = response.data.data || [];
        setData(campaignsData);
        setFilteredData(campaignsData);
        setPagination({
          currentPage: response.data.current_page || 1,
          totalPages: response.data.last_page || 1,
          totalItems: response.data.total || 0,
          itemsPerPage: response.data.per_page || 25,
        });
      } else {
        setError(response.message || 'Failed to fetch data');
      }
    } catch (error) {
      console.error('Error fetching campaign metrics:', error);
      setError('Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter data based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredData(data);
    } else {
      const filtered = data.filter((campaign) => campaign.name?.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredData(filtered);
    }
  }, [searchTerm, data]);

  const handlePageChange = (page) => {
    fetchData(page, pagination.itemsPerPage);
  };

  const handlePerPageChange = (perPage) => {
    fetchData(1, perPage);
  };

  const handleRefresh = () => {
    fetchData(pagination.currentPage, pagination.itemsPerPage);
  };

  const handleSearch = (searchValue) => {
    setSearchTerm(searchValue);
  };

  // Define table columns
  const columns = [
    {
      key: 'name',
      label: 'Campaign Name',
      render: (item) => <div className="font-medium text-gray-900 dark:text-white">{item.name || 'N/A'}</div>,
    },
    {
      key: 'external_id',
      label: 'External ID',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{item.external_id || 'N/A'}</div>,
    },
    {
      key: 'plan.title',
      label: 'Platform',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{item.plan?.title || 'N/A'}</div>,
    },
    {
      key: 'traffic_source.name',
      label: 'Traffic Source',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{item.traffic_source?.name || 'N/A'}</div>,
    },
    {
      key: 'traffic_source.is_enabled',
      label: 'Traffic Source Status',
      render: (item) => (
        <div
          className={`text-sm font-medium ${item.traffic_source?.is_enabled ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {item.traffic_source?.is_enabled ? 'Enabled' : 'Disabled'}
        </div>
      ),
    },
    {
      key: 'traffic_source.is_api_based',
      label: 'API Based',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{item.traffic_source?.is_api_based ? 'Yes' : 'No'}</div>,
    },
    {
      key: 'offers',
      label: 'Offers',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {item.offers?.length > 0 ? (
            <div className="space-y-1">
              {item.offers.map((offer, index) => (
                <div key={offer.id} className="border-l-2 border-blue-500 pl-2">
                  <div className="font-medium">{offer.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    {offer.payout_type === 'fixed' ? `$${offer.payout}` : `${offer.payout}%`} {offer.currency?.toUpperCase()}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">Status: {offer.is_active ? 'Active' : 'Inactive'}</div>
                </div>
              ))}
            </div>
          ) : (
            'No offers'
          )}
        </div>
      ),
    },
    {
      key: 'tracking_url',
      label: 'Tracking URL',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
          {item.tracking_url ? (
            <a
              href={item.tracking_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline break-all">
              {item.tracking_url}
            </a>
          ) : (
            'N/A'
          )}
        </div>
      ),
    },
    {
      key: 'cost',
      label: 'Cost',
      type: 'currency',
      currencyKey: 'offers.0.currency',
      render: (item) => {
        const currency = item.offers?.[0]?.currency || 'usd';
        const symbol = currency === 'usd' ? '$' : currency === 'eur' ? '€' : '£';
        return (
          <div className="font-medium text-gray-900 dark:text-white">
            {symbol}
            {item.cost || 0}
          </div>
        );
      },
    },
    {
      key: 'costModel',
      label: 'Cost Model',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">{item.costModel || 'N/A'}</div>,
    },
    {
      key: 'trafficType',
      label: 'Traffic Type',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">{item.trafficType || 'N/A'}</div>,
    },
    {
      key: 'metrics.profit',
      label: 'Profit',
      type: 'currency',
      currencyKey: 'offers.0.currency',
      render: (item) => {
        const currency = item.offers?.[0]?.currency || 'usd';
        const symbol = currency === 'usd' ? '$' : currency === 'eur' ? '€' : '£';
        const profit = item.metrics?.profit || 0;
        const isPositive = profit > 0;
        return (
          <div className={`font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {symbol}
            {profit}
          </div>
        );
      },
    },
    {
      key: 'metrics.roi',
      label: 'ROI',
      render: (item) => {
        const roi = item.metrics?.roi || 0;
        const isPositive = roi > 0;
        return <div className={`font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{roi}%</div>;
      },
    },
    {
      key: 'metrics.ctr',
      label: 'CTR',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{(item.metrics?.ctr || 0).toFixed(2)}%</div>,
    },
    {
      key: 'metrics.cr',
      label: 'CR',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{(item.metrics?.cr || 0).toFixed(2)}%</div>,
    },
    {
      key: 'metrics.cpv',
      label: 'CPV',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.cpv || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.cv',
      label: 'CV',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">{item.metrics?.cv || 0}</div>,
    },
    {
      key: 'metrics.epv',
      label: 'EPV',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.epv || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.epc',
      label: 'EPC',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.epc || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.ap',
      label: 'AP',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.ap || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.ecpm',
      label: 'eCPM',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.ecpm || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.ecpc',
      label: 'eCPC',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.ecpc || 0).toFixed(2)}</div>,
    },
    {
      key: 'metrics.ecpa',
      label: 'eCPA',
      render: (item) => <div className="text-sm text-gray-600 dark:text-gray-400">${(item.metrics?.ecpa || 0).toFixed(2)}</div>,
    },
    {
      key: 'traffic_source.adAccount',
      label: 'Ad Account',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {item.traffic_source?.adAccount ? (
            <div className="space-y-1">
              <div className="font-medium">{item.traffic_source.adAccount.account_name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-500">{item.traffic_source.adAccount.platform?.title}</div>
              <div className="text-xs text-gray-500 dark:text-gray-500">
                Expires: {new Date(item.traffic_source.adAccount.expires_at).toLocaleDateString()}
              </div>
            </div>
          ) : (
            'No ad account'
          )}
        </div>
      ),
    },
    {
      key: 'traffic_source.parameters',
      label: 'Tracking Parameters',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {item.traffic_source?.parameters?.length > 0 ? (
            <div className="space-y-1">
              {item.traffic_source.parameters.map((param) => (
                <div key={param.id} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {param.name}: {param.parameter} = {param.token}
                </div>
              ))}
            </div>
          ) : (
            'No parameters'
          )}
        </div>
      ),
    },
    {
      key: 'created_at',
      label: 'Created At',
      type: 'date',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {new Date(item.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
          })}
        </div>
      ),
    },
    {
      key: 'updated_at',
      label: 'Last Updated',
      type: 'date',
      render: (item) => (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {new Date(item.updated_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
          })}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      title="Campaign Reports"
      description={`Comprehensive overview of all campaign metrics (${filteredData.length} of ${pagination.totalItems} campaigns${searchTerm.trim() ? ' filtered' : ''})`}
      data={filteredData}
      columns={columns}
      loading={loading}
      totalCount={filteredData.length}
      currentPage={pagination.currentPage}
      totalPages={pagination.totalPages}
      perPage={pagination.itemsPerPage}
      onPageChange={handlePageChange}
      onPerPageChange={handlePerPageChange}
      onRefresh={handleRefresh}
      showAddButton={false}
      searchable={true}
      searchPlaceholder="Search campaigns by name..."
      onSearch={handleSearch}
      searchValue={searchTerm}
      extraButtons={
        <button
          onClick={() => {
            // Export all filtered data
            if (filteredData.length === 0) return;

            const headers = [
              'Campaign Name',
              'External ID',
              'Tracking URL',
              'Platform ID',
              'Platform Title',
              'Platform Created At',
              'Platform Updated At',
              'Traffic Source ID',
              'Traffic Source Name',
              'Traffic Source Enabled',
              'Traffic Source API Based',
              'Traffic Source Created At',
              'Traffic Source Updated At',
              'Ad Account ID',
              'Ad Account Name',
              'Ad Account Customer ID',
              'Ad Account Expires At',
              'Ad Account Platform ID',
              'Ad Account Platform Title',
              'Ad Account Created At',
              'Ad Account Updated At',
              'Cost',
              'Cost Model',
              'Traffic Type',
              'Profit',
              'ROI',
              'CTR',
              'CR',
              'CV',
              'CPV',
              'EPV',
              'EPC',
              'AP',
              'eCPM',
              'eCPC',
              'eCPA',
              'Offer ID',
              'Offer Name',
              'Offer URL',
              'Offer Payout Type',
              'Offer Payout',
              'Offer Currency',
              'Offer Tracking Parameter',
              'Offer Active',
              'Offer Created At',
              'Offer Updated At',
              'Parameter ID',
              'Parameter Name',
              'Parameter Parameter',
              'Parameter Token',
              'Parameter Created At',
              'Parameter Updated At',
              'Campaign Created At',
              'Campaign Updated At',
            ];

            const csvContent = [
              headers.join(','),
              ...filteredData.map((item) => {
                // Get first offer (assuming single offer per campaign)
                const offer = item.offers?.[0] || {};
                // Get first parameter (assuming single parameter per traffic source)
                const parameter = item.traffic_source?.parameters?.[0] || {};

                return [
                  `"${item.name || ''}"`,
                  `"${item.external_id || ''}"`,
                  `"${item.tracking_url || ''}"`,
                  `"${item.plan?.id || ''}"`,
                  `"${item.plan?.title || ''}"`,
                  `"${item.plan?.created_at || ''}"`,
                  `"${item.plan?.updated_at || ''}"`,
                  `"${item.traffic_source?.id || ''}"`,
                  `"${item.traffic_source?.name || ''}"`,
                  item.traffic_source?.is_enabled ? 'true' : 'false',
                  item.traffic_source?.is_api_based ? 'true' : 'false',
                  `"${item.traffic_source?.created_at || ''}"`,
                  `"${item.traffic_source?.updated_at || ''}"`,
                  `"${item.traffic_source?.adAccount?.id || ''}"`,
                  `"${item.traffic_source?.adAccount?.account_name || ''}"`,
                  `"${item.traffic_source?.adAccount?.customer_id || ''}"`,
                  `"${item.traffic_source?.adAccount?.expires_at || ''}"`,
                  `"${item.traffic_source?.adAccount?.platform?.id || ''}"`,
                  `"${item.traffic_source?.adAccount?.platform?.title || ''}"`,
                  `"${item.traffic_source?.adAccount?.created_at || ''}"`,
                  `"${item.traffic_source?.adAccount?.updated_at || ''}"`,
                  item.cost || 0,
                  `"${item.costModel || ''}"`,
                  `"${item.trafficType || ''}"`,
                  item.metrics?.profit || 0,
                  item.metrics?.roi || 0,
                  item.metrics?.ctr || 0,
                  item.metrics?.cr || 0,
                  item.metrics?.cv || 0,
                  item.metrics?.cpv || 0,
                  item.metrics?.epv || 0,
                  item.metrics?.epc || 0,
                  item.metrics?.ap || 0,
                  item.metrics?.ecpm || 0,
                  item.metrics?.ecpc || 0,
                  item.metrics?.ecpa || 0,
                  `"${offer.id || ''}"`,
                  `"${offer.name || ''}"`,
                  `"${offer.offer_url || ''}"`,
                  `"${offer.payout_type || ''}"`,
                  offer.payout || 0,
                  `"${offer.currency || ''}"`,
                  `"${offer.tracking_parameter || ''}"`,
                  offer.is_active ? 'true' : 'false',
                  `"${offer.created_at || ''}"`,
                  `"${offer.updated_at || ''}"`,
                  `"${parameter.id || ''}"`,
                  `"${parameter.name || ''}"`,
                  `"${parameter.parameter || ''}"`,
                  `"${parameter.token || ''}"`,
                  `"${parameter.created_at || ''}"`,
                  `"${parameter.updated_at || ''}"`,
                  `"${item.created_at || ''}"`,
                  `"${item.updated_at || ''}"`,
                ].join(',');
              }),
            ].join('\n');

            const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `all-campaigns-complete-${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          disabled={filteredData.length === 0}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white px-4 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 whitespace-nowrap">
          <Icon icon="material-symbols:download" className="text-lg" />
          Export All Complete ({filteredData.length})
        </button>
      }
      actions={[
        {
          icon: 'material-symbols:download',
          title: 'Export Campaign Data',
          colorType: 'export',
          onClick: (item) => {
            // Export single campaign data with all details
            const filename = `campaign-${item.name?.replace(/[^a-zA-Z0-9]/g, '-') || item.id}`;

            // Create comprehensive CSV content for single campaign
            const headers = [
              'Campaign Name',
              'External ID',
              'Tracking URL',
              'Platform ID',
              'Platform Title',
              'Platform Created At',
              'Platform Updated At',
              'Traffic Source ID',
              'Traffic Source Name',
              'Traffic Source Enabled',
              'Traffic Source API Based',
              'Traffic Source Created At',
              'Traffic Source Updated At',
              'Ad Account ID',
              'Ad Account Name',
              'Ad Account Customer ID',
              'Ad Account Expires At',
              'Ad Account Platform ID',
              'Ad Account Platform Title',
              'Ad Account Created At',
              'Ad Account Updated At',
              'Cost',
              'Cost Model',
              'Traffic Type',
              'Profit',
              'ROI',
              'CTR',
              'CR',
              'CV',
              'CPV',
              'EPV',
              'EPC',
              'AP',
              'eCPM',
              'eCPC',
              'eCPA',
              'Offer ID',
              'Offer Name',
              'Offer URL',
              'Offer Payout Type',
              'Offer Payout',
              'Offer Currency',
              'Offer Tracking Parameter',
              'Offer Active',
              'Offer Created At',
              'Offer Updated At',
              'Parameter ID',
              'Parameter Name',
              'Parameter Parameter',
              'Parameter Token',
              'Parameter Created At',
              'Parameter Updated At',
              'Campaign Created At',
              'Campaign Updated At',
            ];

            // Get first offer and parameter
            const offer = item.offers?.[0] || {};
            const parameter = item.traffic_source?.parameters?.[0] || {};

            const csvContent = [
              headers.join(','),
              [
                `"${item.name || ''}"`,
                `"${item.external_id || ''}"`,
                `"${item.tracking_url || ''}"`,
                `"${item.plan?.id || ''}"`,
                `"${item.plan?.title || ''}"`,
                `"${item.plan?.created_at || ''}"`,
                `"${item.plan?.updated_at || ''}"`,
                `"${item.traffic_source?.id || ''}"`,
                `"${item.traffic_source?.name || ''}"`,
                item.traffic_source?.is_enabled ? 'true' : 'false',
                item.traffic_source?.is_api_based ? 'true' : 'false',
                `"${item.traffic_source?.created_at || ''}"`,
                `"${item.traffic_source?.updated_at || ''}"`,
                `"${item.traffic_source?.adAccount?.id || ''}"`,
                `"${item.traffic_source?.adAccount?.account_name || ''}"`,
                `"${item.traffic_source?.adAccount?.customer_id || ''}"`,
                `"${item.traffic_source?.adAccount?.expires_at || ''}"`,
                `"${item.traffic_source?.adAccount?.platform?.id || ''}"`,
                `"${item.traffic_source?.adAccount?.platform?.title || ''}"`,
                `"${item.traffic_source?.adAccount?.created_at || ''}"`,
                `"${item.traffic_source?.adAccount?.updated_at || ''}"`,
                item.cost || 0,
                `"${item.costModel || ''}"`,
                `"${item.trafficType || ''}"`,
                item.metrics?.profit || 0,
                item.metrics?.roi || 0,
                item.metrics?.ctr || 0,
                item.metrics?.cr || 0,
                item.metrics?.cv || 0,
                item.metrics?.cpv || 0,
                item.metrics?.epv || 0,
                item.metrics?.epc || 0,
                item.metrics?.ap || 0,
                item.metrics?.ecpm || 0,
                item.metrics?.ecpc || 0,
                item.metrics?.ecpa || 0,
                `"${offer.id || ''}"`,
                `"${offer.name || ''}"`,
                `"${offer.offer_url || ''}"`,
                `"${offer.payout_type || ''}"`,
                offer.payout || 0,
                `"${offer.currency || ''}"`,
                `"${offer.tracking_parameter || ''}"`,
                offer.is_active ? 'true' : 'false',
                `"${offer.created_at || ''}"`,
                `"${offer.updated_at || ''}"`,
                `"${parameter.id || ''}"`,
                `"${parameter.name || ''}"`,
                `"${parameter.parameter || ''}"`,
                `"${parameter.token || ''}"`,
                `"${parameter.created_at || ''}"`,
                `"${parameter.updated_at || ''}"`,
                `"${item.created_at || ''}"`,
                `"${item.updated_at || ''}"`,
              ].join(','),
            ].join('\n');

            // Download CSV file
            const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${filename}-complete-${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          },
        },
      ]}
      emptyStateIcon="material-symbols:analytics"
      emptyStateTitle={searchTerm.trim() ? 'No matching campaigns found' : 'No campaign data found'}
      emptyStateDescription={searchTerm.trim() ? 'Try adjusting your search terms.' : 'Start by creating your first campaign to see metrics here.'}
      cardClassName="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
    />
  );
};

export default ReportsLayer;
