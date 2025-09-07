'use client';
import React, {useState, useEffect, useCallback, forwardRef, useImperativeHandle} from 'react';
import {Icon} from '@iconify/react';
import apiClient from '@/lib/api/client';
import {API_BASES, API_ENDPOINTS} from '@/lib/api/config';
import {useToast} from '@/contexts/ToastContext';
import DataTable from './ui/DataTable';
import {StatusBadge} from './ui/ProgressBar';
import AddTrafficSourceDialog from './AddTrafficSourceDialog';

const TrafficSourcesLayer = forwardRef((props, ref) => {
  const [trafficSources, setTrafficSources] = useState([]);
  const [filteredTrafficSources, setFilteredTrafficSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedTrafficSource, setSelectedTrafficSource] = useState(null);
  const [connectingTrafficSourceId, setConnectingTrafficSourceId] = useState(null);
  const {toast} = useToast();

  // New state for platform filter
  const [selectedPlatformId, setSelectedPlatformId] = useState('');
  const [platforms, setPlatforms] = useState([]);
  const [platformsLoading, setPlatformsLoading] = useState(false);

  // Fetch platforms for filter dropdown
  const fetchPlatforms = async () => {
    setPlatformsLoading(true);
    try {
      console.log('Fetching platforms from endpoint: /platforms?limit=100');
      console.log('Base URL:', API_BASES.USER_V1);

      const response = await apiClient.get('/platforms?limit=100', {
        baseURL: API_BASES.USER_V1,
      });

      console.log('Platforms response:', response.data);
      console.log('Response structure:', {
        hasData: !!response.data,
        hasError: !!response.data?.error,
        hasDataData: !!response.data?.data,
        dataType: typeof response.data?.data,
        isArray: Array.isArray(response.data?.data),
      });

      if (response.data && !response.data.error && response.data.data) {
        console.log('Setting platforms:', response.data.data);
        setPlatforms(response.data.data);
      } else {
        console.log('No platforms data found in response');
        console.log('Trying alternative response structure...');

        // Try alternative response structures
        if (response.data && !response.data.error && Array.isArray(response.data)) {
          console.log('Found platforms in response.data array:', response.data);
          setPlatforms(response.data);
        } else if (response.data && !response.data.error && response.data.platforms) {
          console.log('Found platforms in response.data.platforms:', response.data.platforms);
          setPlatforms(response.data.platforms);
        } else {
          console.log('No valid platforms data found in any structure');
          setPlatforms([]);
        }
      }
    } catch (error) {
      console.error('Error fetching platforms:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
      setPlatforms([]);
    } finally {
      setPlatformsLoading(false);
    }
  };

  // Fetch traffic sources from API with platform filter
  const fetchTrafficSources = useCallback(async (page = 1, limit = 25, platformId = '') => {
    try {
      setLoading(true);

      // Build query parameters
      let queryParams = `limit=${limit}&page=${page}`;
      if (platformId) {
        queryParams += `&platform_id=${platformId}`;
      }

      const response = await apiClient.get(`${API_ENDPOINTS.TRAFFIC_SOURCES}?${queryParams}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        const sources = responseData.data || [];
        setTrafficSources(sources);
        setFilteredTrafficSources(sources);
        setCurrentPage(responseData.current_page || 1);
        setTotalPages(responseData.last_page || 1);
        setPerPage(responseData.per_page || 25);
        setTotal(responseData.total || 0);
      }
    } catch (error) {
      console.log('Error fetching traffic sources:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Expose refetch function to parent component
  useImperativeHandle(
    ref,
    () => ({
      refetchTrafficSources: () => {
        // Always refetch with current state to ensure we get fresh data
        fetchTrafficSources(currentPage, perPage, selectedPlatformId);
      },
    }),
    [currentPage, perPage, selectedPlatformId, fetchTrafficSources]
  );

  useEffect(() => {
    console.log('TrafficSourcesLayer mounted, fetching platforms...');
    fetchPlatforms();
  }, []);

  useEffect(() => {
    fetchTrafficSources(currentPage, perPage, selectedPlatformId);
  }, [currentPage, perPage, selectedPlatformId]);

  // Handle platform filter change
  const handlePlatformFilterChange = (platformId) => {
    setSelectedPlatformId(platformId);
    setCurrentPage(1); // Reset to first page when filter changes
    setSearchTerm(''); // Reset search when filter changes
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId;
      return (value) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setSearchTerm(value);

          if (!value.trim()) {
            setFilteredTrafficSources(trafficSources);
            return;
          }

          const filtered = trafficSources.filter((source) => source.name && source.name.toLowerCase().includes(value.toLowerCase()));
          setFilteredTrafficSources(filtered);
        }, 300); // 300ms delay
      };
    })(),
    [trafficSources]
  );

  // Handle search input change
  const handleSearch = (value) => {
    debouncedSearch(value);
  };

  // Get filtered total count
  const getFilteredTotal = () => {
    return searchTerm.trim() ? filteredTrafficSources.length : total;
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Handle per page change
  const handlePerPageChange = (newPerPage) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
  };

  // Handle refresh
  const handleRefresh = () => {
    fetchTrafficSources(currentPage, perPage, selectedPlatformId);
  };

  // Handle traffic source created
  const handleTrafficSourceCreated = () => {
    fetchTrafficSources(currentPage, perPage, selectedPlatformId);
  };

  // Handle traffic source updated
  const handleTrafficSourceUpdated = () => {
    fetchTrafficSources(currentPage, perPage, selectedPlatformId);
  };

  // Handle edit click
  const handleEditClick = (trafficSource) => {
    setSelectedTrafficSource(trafficSource);
    setShowEditDialog(true);
  };

  // Handle close edit dialog
  const handleCloseEditDialog = () => {
    setShowEditDialog(false);
    setSelectedTrafficSource(null);
  };

  // Handle Google Ads connection
  const handleGoogleAdsConnect = async (trafficSource) => {
    try {
      setConnectingTrafficSourceId(trafficSource.id);

      const response = await apiClient.get(`${API_ENDPOINTS.GOOGLE_ADS.CONNECT}?trafficSourceId=${trafficSource.id}`, {
        baseURL: API_BASES.DEFAULT,
      });

      if (response.data && !response.data.error && response.data.data?.authorization_url) {
        // Open the authorization URL in a new tab
        const newWindow = window.open(response.data.data.authorization_url, '_blank', 'noopener,noreferrer');

        if (newWindow) {
          toast.success(`Google Ads connection initiated for "${trafficSource.name}". Please complete the authorization in the new tab.`);
        } else {
          toast.warning('Popup blocked! Please allow popups and try again, or copy the authorization URL manually.');
          // Fallback: copy URL to clipboard if possible
          if (navigator.clipboard) {
            navigator.clipboard.writeText(response.data.data.authorization_url);
            toast.info('Authorization URL copied to clipboard. Please paste it in a new tab.');
          }
        }
      } else {
        console.error('Failed to get authorization URL:', response.data);
        const errorMessage = response.data?.message || 'Failed to get Google Ads authorization URL.';
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error('Error connecting to Google Ads:', error);
      const errorMessage = error.response?.data?.message || 'Failed to connect to Google Ads. Please check your connection and try again.';
      toast.error(errorMessage);
    } finally {
      setConnectingTrafficSourceId(null);
    }
  };

  // Define table columns based on API response structure
  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (item) => (
        <span
          className="fw-medium fs-14 text-truncate"
          style={{
            maxWidth: '120px',
            display: 'inline-block',
            color: 'var(--theme-text-primary)',
          }}
          title={item.id}>
          {item.id?.split('-')[0]}...
        </span>
      ),
    },
    {
      key: 'name',
      label: 'Traffic Source Name',
      render: (item) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-white">{item.name || 'N/A'}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{item.is_api_based ? 'API Based' : 'Manual'}</div>
        </div>
      ),
    },
    // {
    //   key: 'parameters',
    //   label: 'Parameters',
    //   render: (item) => (
    //     <div>
    //       {item.parameters && item.parameters.length > 0 ? (
    //         <div className="flex flex-wrap gap-1">
    //           {item.parameters.map((param, index) => (
    //             <span
    //               key={param.id}
    //               className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
    //               {param.name}: {param.token}
    //             </span>
    //           ))}
    //         </div>
    //       ) : (
    //         <span className="text-gray-500 dark:text-gray-400 text-sm">No parameters</span>
    //       )}
    //     </div>
    //   ),
    // },
    {
      key: 'tracking_url_template',
      label: 'Tracking URL',
      render: (item) => (
        <div>
          {item.tracking_url_template ? (
            <a
              href={item.tracking_url_template}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-700 no-underline mt-1 inline-block">
              <Icon icon="material-symbols:link" className="mr-1" />
              View Template
            </a>
          ) : (
            <span className="text-gray-500 dark:text-gray-400 text-sm">No template</span>
          )}
        </div>
      ),
    },
    {
      key: 'is_enabled',
      label: 'Status',
      render: (item) => (
        <StatusBadge
          status={item.is_enabled ? 'Active' : 'Inactive'}
          customConfig={{
            active: {
              color: 'bg-green-100 text-green-800',
              icon: 'material-symbols:play-circle',
            },
            inactive: {
              color: 'bg-red-100 text-red-800',
              icon: 'material-symbols:pause-circle',
            },
          }}
        />
      ),
    },
    {
      key: 'created_at',
      label: 'Created',
      render: (item) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">{item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'}</span>
      ),
    },
    {
      key: 'updated_at',
      label: 'Updated',
      render: (item) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">{item.updated_at ? new Date(item.updated_at).toLocaleDateString() : 'N/A'}</span>
      ),
    },
  ];

  // Define actions
  const actions = [
    {
      icon: 'material-symbols:edit',
      title: 'Edit',
      colorType: 'edit',
      onClick: (item) => handleEditClick(item),
    },
    {
      icon: 'logos:google-ads',
      title: (item) => (connectingTrafficSourceId === item.id ? 'Connecting...' : 'Connect Google Ads'),
      colorType: 'connect',
      onClick: (item) => handleGoogleAdsConnect(item),
      disabled: (item) => item.is_enabled,
      loading: (item) => connectingTrafficSourceId === item.id,
      customConfig: {
        connect: {
          className:
            'hover:from-blue-600 hover:to-blue-700 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-800 shadow-md hover:shadow-lg transition-all duration-200 border-0',
          icon: 'logos:google-ads',
        },
      },
    },
    // {
    //   icon: 'material-symbols:visibility',
    //   title: 'View Details',
    //   colorType: 'view',
    //   onClick: (item) => console.log('View:', item),
    // },
    // {
    //   icon: 'material-symbols:more-vert',
    //   title: 'More Options',
    //   colorType: 'more',
    //   onClick: (item) => console.log('More:', item),
    // },
  ];

  return (
    <>
      {/* Debug info */}
      {console.log('TrafficSourcesLayer render:', {
        platformsLength: platforms.length,
        selectedPlatformId,
        platformsLoading,
        platformFilter: true,
      })}

      <DataTable
        title="Traffic Sources Management"
        description={`Manage and track all your traffic sources (${getFilteredTotal()} total${searchTerm.trim() ? ' filtered' : ''})`}
        data={filteredTrafficSources}
        columns={columns}
        loading={loading}
        totalCount={getFilteredTotal()}
        currentPage={currentPage}
        totalPages={totalPages}
        perPage={perPage}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onRefresh={handleRefresh}
        showAddButton={true}
        addButtonText="Add New Traffic Source"
        addButtonIcon="solar:add-circle-bold"
        onAddClick={() => setShowAddDialog(true)}
        emptyStateIcon="material-symbols:traffic"
        emptyStateTitle={searchTerm.trim() ? 'No matching traffic sources found' : 'No traffic sources found'}
        emptyStateDescription={searchTerm.trim() ? 'Try adjusting your search terms.' : 'Try adjusting your filters or search terms.'}
        actions={actions}
        searchable={true}
        searchPlaceholder="Search by traffic source name..."
        onSearch={handleSearch}
        searchValue={searchTerm}
        platformFilter={true}
        platforms={platforms}
        selectedPlatformId={selectedPlatformId}
        onPlatformFilterChange={handlePlatformFilterChange}
        platformsLoading={platformsLoading}
        // Debug props
        debugPlatforms={platforms}
        debugPlatformsLength={platforms.length}
      />

      {/* Add Traffic Source Dialog */}
      <AddTrafficSourceDialog isOpen={showAddDialog} onClose={() => setShowAddDialog(false)} onSuccess={handleTrafficSourceCreated} />

      {/* Edit Traffic Source Dialog */}
      <AddTrafficSourceDialog
        isOpen={showEditDialog}
        onClose={handleCloseEditDialog}
        onSuccess={handleTrafficSourceUpdated}
        mode="edit"
        trafficSourceData={selectedTrafficSource}
      />
    </>
  );
});

export default TrafficSourcesLayer;
