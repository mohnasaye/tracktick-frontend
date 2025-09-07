'use client';
import React, {useState, useEffect, useCallback} from 'react';
import {Icon} from '@iconify/react';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';
import DataTable from './ui/DataTable';
import {StatusBadge} from './ui/ProgressBar';
import AddAffiliateNetworkDialog from './AddAffiliateNetworkDialog';

const AffiliateNetworksLayer = () => {
  const [affiliateNetworks, setAffiliateNetworks] = useState([]);
  const [filteredAffiliateNetworks, setFilteredAffiliateNetworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState(null);

  // Fetch affiliate networks from API
  const fetchAffiliateNetworks = async (page = 1, limit = 25) => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/affiliate_networks?limit=${limit}&page=${page}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        const networks = responseData.data || [];
        setAffiliateNetworks(networks);
        setFilteredAffiliateNetworks(networks);
        setCurrentPage(responseData.current_page || 1);
        setTotalPages(responseData.last_page || 1);
        setPerPage(responseData.per_page || 25);
        setTotal(responseData.total || 0);
      }
    } catch (error) {
      console.log('Error fetching affiliate networks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAffiliateNetworks(currentPage, perPage);
  }, [currentPage, perPage]);

  // Debounced search function
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId;
      return (value) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setSearchTerm(value);

          if (!value.trim()) {
            setFilteredAffiliateNetworks(affiliateNetworks);
            return;
          }

          const filtered = affiliateNetworks.filter((network) => network.name && network.name.toLowerCase().includes(value.toLowerCase()));
          setFilteredAffiliateNetworks(filtered);
        }, 300); // 300ms delay
      };
    })(),
    [affiliateNetworks]
  );

  // Handle search input change
  const handleSearch = (value) => {
    debouncedSearch(value);
  };

  // Get filtered total count
  const getFilteredTotal = () => {
    return searchTerm.trim() ? filteredAffiliateNetworks.length : total;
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

  // Handle successful network creation
  const handleNetworkCreated = () => {
    // Refresh the networks list and reset search
    setSearchTerm('');
    fetchAffiliateNetworks(currentPage, perPage);
  };

  // Handle successful network update
  const handleNetworkUpdated = () => {
    // Refresh the networks list and reset search
    setSearchTerm('');
    fetchAffiliateNetworks(currentPage, perPage);
  };

  // Handle edit network
  const handleEditNetwork = (network) => {
    setSelectedNetwork(network);
    setShowEditDialog(true);
  };

  // Handle close edit dialog
  const handleCloseEditDialog = () => {
    setShowEditDialog(false);
    setSelectedNetwork(null);
  };

  // Define table columns
  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (item) => (
        <span className="font-mono text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded border" title={item.id}>
          {item.id.split('-')[0]}...
        </span>
      ),
    },
    {
      key: 'name',
      label: 'Network Name',
      render: (item) => (
        <div>
          <div className="font-semibold text-gray-900 hover:text-blue-600 cursor-pointer transition-colors">{item.name}</div>
        </div>
      ),
    },
    {
      key: 'currency',
      label: 'Currency',
      render: (item) => (
        <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full border border-green-200">
          {item.currency?.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'postbackUrl',
      label: 'Postback URL',
      render: (item) => (
        <div className="max-w-xs">
          <div className="text-sm text-gray-600 truncate mb-2" title={item.postbackUrl}>
            {item.postbackUrl}
          </div>
          {item.postbackUrl && (
            <a
              href={item.postbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 no-underline transition-colors">
              <Icon icon="material-symbols:link" className="mr-1" />
              View URL
            </a>
          )}
        </div>
      ),
    },
    {
      key: 'parameters',
      label: 'Parameters',
      render: (item) => (
        <div className="max-w-xs">
          <div className="text-sm text-gray-600 mb-2">
            <span className="font-medium text-gray-900">{item.parameters?.length || 0}</span> parameters
          </div>
          {item.parameters && item.parameters.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {item.parameters.slice(0, 3).map((param, index) => (
                <span
                  key={param.id}
                  className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full border border-blue-200">
                  {param.name}
                </span>
              ))}
              {item.parameters.length > 3 && <span className="text-xs text-gray-500 flex items-center">+{item.parameters.length - 3} more</span>}
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'notes',
      label: 'Notes',
      render: (item) => (
        <div className="max-w-xs">
          {item.notes ? (
            <span className="text-sm text-gray-700 bg-gray-50 px-2 py-1 rounded border">{item.notes}</span>
          ) : (
            <span className="text-sm text-gray-400 italic">No notes</span>
          )}
        </div>
      ),
    },
    {
      key: 'created_at',
      label: 'Created At',
      render: (item) => (
        <div className="text-sm text-gray-600">
          <div className="font-medium text-gray-900">
            {new Date(item.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: '2-digit',
            })}
          </div>
        </div>
      ),
    },
    {
      key: 'updated_at',
      label: 'Last Updated',
      render: (item) => (
        <div className="text-sm text-gray-600">
          <div className="font-medium text-gray-900">
            {new Date(item.updated_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: '2-digit',
            })}
          </div>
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
        handleEditNetwork(item);
      },
    },
    {
      icon: 'material-symbols:visibility',
      title: 'View Details',
      colorType: 'view',
      onClick: (item) => {
        console.log('View affiliate network details:', item);
        // TODO: Implement view details functionality
      },
    },
    {
      icon: 'material-symbols:delete',
      title: 'Delete',
      colorType: 'delete',
      onClick: (item) => {
        console.log('Delete affiliate network:', item);
        // TODO: Implement delete functionality
      },
    },
  ];

  return (
    <>
      <DataTable
        title="Affiliate Networks Management"
        description={`Manage and track all your affiliate networks (${getFilteredTotal()} total${searchTerm.trim() ? ' filtered' : ''})`}
        data={filteredAffiliateNetworks}
        columns={columns}
        loading={loading}
        totalCount={getFilteredTotal()}
        currentPage={currentPage}
        totalPages={totalPages}
        perPage={perPage}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onRefresh={() => {
          setSearchTerm('');
          fetchAffiliateNetworks(currentPage, perPage);
        }}
        showAddButton={true}
        addButtonText="Add New Network"
        addButtonIcon="solar:add-circle-bold"
        onAddClick={() => setShowAddDialog(true)}
        emptyStateIcon="material-symbols:network-ping"
        emptyStateTitle={searchTerm.trim() ? 'No matching networks found' : 'No affiliate networks found'}
        emptyStateDescription={searchTerm.trim() ? 'Try adjusting your search terms.' : 'Try adjusting your filters or search terms.'}
        actions={actions}
        searchable={true}
        searchPlaceholder="Search by network name..."
        onSearch={handleSearch}
        searchValue={searchTerm}
      />

      {/* Add Affiliate Network Dialog */}
      <AddAffiliateNetworkDialog isOpen={showAddDialog} onClose={() => setShowAddDialog(false)} onSuccess={handleNetworkCreated} />

      {/* Edit Affiliate Network Dialog */}
      <AddAffiliateNetworkDialog
        isOpen={showEditDialog}
        onClose={handleCloseEditDialog}
        onSuccess={handleNetworkUpdated}
        mode="edit"
        affiliateNetworkData={selectedNetwork}
      />
    </>
  );
};

export default AffiliateNetworksLayer;
