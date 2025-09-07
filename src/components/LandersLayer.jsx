'use client';
import React, {useState, useEffect, useCallback} from 'react';
import {Icon} from '@iconify/react';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

import DataTable from './ui/DataTable';
import {StatusBadge} from './ui/ProgressBar';
import AddLanderDialog from './AddLanderDialog';

const LandersLayer = () => {
  const [landers, setLanders] = useState([]);
  const [filteredLanders, setFilteredLanders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedLander, setSelectedLander] = useState(null);
  const [countries, setCountries] = useState([]);

  // New state for campaign filter
  const [selectedCampaignId, setSelectedCampaignId] = useState('');
  const [campaigns, setCampaigns] = useState([]);
  const [campaignsLoading, setCampaignsLoading] = useState(false);

  // Fetch campaigns for filter dropdown
  const fetchCampaigns = async () => {
    try {
      setCampaignsLoading(true);
      const response = await apiClient.get('/campaigns?limit=100', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        setCampaigns(responseData.data || []);
      }
    } catch (error) {
      console.log('Error fetching campaigns:', error);
    } finally {
      setCampaignsLoading(false);
    }
  };

  // Fetch countries from API
  const fetchCountries = async () => {
    try {
      const response = await apiClient.get('/country?limit=200', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setCountries(response.data.data || []);
      }
    } catch (error) {
      console.log('Error fetching countries:', error);
      setCountries([]);
    }
  };

  // Fetch landers from API with campaign filter
  const fetchLanders = async (page = 1, limit = 25, campaignId = '') => {
    try {
      setLoading(true);

      // Build query parameters
      let queryParams = `limit=${limit}&page=${page}`;
      if (campaignId) {
        queryParams += `&campaign_id=${campaignId}`;
      }

      const response = await apiClient.get(`/landers?${queryParams}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        const landersData = responseData.data || [];
        setLanders(landersData);
        setFilteredLanders(landersData);
        setCurrentPage(responseData.current_page || 1);
        setTotalPages(responseData.last_page || 1);
        setPerPage(responseData.per_page || 25);
        setTotal(responseData.total || 0);
      }
    } catch (error) {
      console.log('Error fetching landers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
    fetchCountries();
  }, []);

  useEffect(() => {
    fetchLanders(currentPage, perPage, selectedCampaignId);
  }, [currentPage, perPage, selectedCampaignId]);

  // Handle campaign filter change
  const handleCampaignFilterChange = (campaignId) => {
    setSelectedCampaignId(campaignId);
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
            setFilteredLanders(landers);
            return;
          }

          const filtered = landers.filter((lander) => lander.name && lander.name.toLowerCase().includes(value.toLowerCase()));
          setFilteredLanders(filtered);
        }, 300); // 300ms delay
      };
    })(),
    [landers]
  );

  // Handle search input change
  const handleSearch = (value) => {
    debouncedSearch(value);
  };

  // Get filtered total count
  const getFilteredTotal = () => {
    return searchTerm.trim() ? filteredLanders.length : total;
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
    fetchLanders(currentPage, perPage, selectedCampaignId);
  };

  // Handle successful lander creation
  const handleLanderCreated = () => {
    // Refresh the landers list
    fetchLanders(currentPage, perPage, selectedCampaignId);
  };

  // Handle successful lander update
  const handleLanderUpdated = () => {
    // Refresh the landers list
    fetchLanders(currentPage, perPage, selectedCampaignId);
  };

  // Handle edit lander
  const handleEditLander = (lander) => {
    setSelectedLander(lander);
    setShowEditDialog(true);
  };

  // Handle close edit dialog
  const handleCloseEditDialog = () => {
    setShowEditDialog(false);
    setSelectedLander(null);
  };

  // Get country name by UUID
  const getCountryName = (countryName) => {
    return countryName ? countryName : 'Unknown Country';
  };

  // Define table columns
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
          {item.id.split('-')[0]}...
        </span>
      ),
    },
    {
      key: 'name',
      label: 'Lander Name',
      render: (item) => (
        <div>
          <div className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">{item.name}</div>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-700 no-underline mt-1 inline-block">
              <Icon icon="material-symbols:link" className="mr-1" />
              View URL
            </a>
          )}
        </div>
      ),
    },
    {
      key: 'country_id',
      label: 'Country',
      render: (item) => (
        <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-gray-800 bg-gray-100 rounded-full">
          {getCountryName(item?.country?.english_name)}
        </span>
      ),
    },
    {
      key: 'notes',
      label: 'Notes',
      render: (item) => <span className="text-sm text-gray-600">{item.notes || 'No notes'}</span>,
    },
    {
      key: 'created_at',
      label: 'Created Date',
      render: (item) => (
        <div className="text-sm text-gray-600">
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
      render: (item) => (
        <div className="text-sm text-gray-600">
          {new Date(item.updated_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
          })}
        </div>
      ),
    },
  ];

  // Define table actions
  const actions = [
    {
      icon: 'material-symbols:edit',
      title: 'Edit',
      colorType: 'edit',
      onClick: (item) => {
        handleEditLander(item);
      },
    },
  ];

  return (
    <>
      <DataTable
        title="Landers Management"
        description={`Manage and track all your landers (${getFilteredTotal()} total${searchTerm.trim() ? ' filtered' : ''})`}
        data={filteredLanders}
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
        addButtonText="Add New Lander"
        addButtonIcon="solar:add-circle-bold"
        onAddClick={() => setShowAddDialog(true)}
        emptyStateIcon="material-symbols:web"
        emptyStateTitle={searchTerm.trim() ? 'No matching landers found' : 'No landers found'}
        emptyStateDescription={searchTerm.trim() ? 'Try adjusting your search terms.' : 'Try adjusting your filters or search terms.'}
        actions={actions}
        searchable={true}
        searchPlaceholder="Search by lander name..."
        onSearch={handleSearch}
        searchValue={searchTerm}
        campaignFilter={true}
        campaigns={campaigns}
        selectedCampaignId={selectedCampaignId}
        onCampaignFilterChange={handleCampaignFilterChange}
        campaignsLoading={campaignsLoading}
      />

      {/* Add Lander Dialog */}
      <AddLanderDialog isOpen={showAddDialog} onClose={() => setShowAddDialog(false)} onSuccess={handleLanderCreated} />

      {/* Edit Lander Dialog */}
      <AddLanderDialog
        isOpen={showEditDialog}
        onClose={handleCloseEditDialog}
        onSuccess={handleLanderUpdated}
        mode="edit"
        landerData={selectedLander}
      />
    </>
  );
};

export default LandersLayer;
