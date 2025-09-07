'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';
import AddOfferDialog from './AddOfferDialog';

import DataTable from './ui/DataTable';
import {StatusBadge} from './ui/ProgressBar';

const OffersLayer = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotal] = useState(0);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);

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

  // Fetch offers from API with campaign filter
  const fetchOffers = async (page = 1, limit = 25, campaignId = '') => {
    try {
      setLoading(true);

      // Build query parameters
      let queryParams = `limit=${limit}&page=${page}`;
      if (campaignId) {
        queryParams += `&campaign_id=${campaignId}`;
      }

      const response = await apiClient.get(`/offers?${queryParams}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        setOffers(responseData.data || []);
        setCurrentPage(responseData.current_page || 1);
        setTotalPages(responseData.last_page || 1);
        setPerPage(responseData.per_page || 25);
        setTotal(responseData.total || 0);
      }
    } catch (error) {
      console.log('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  useEffect(() => {
    fetchOffers(currentPage, perPage, selectedCampaignId);
  }, [currentPage, perPage, selectedCampaignId]);

  // Handle campaign filter change
  const handleCampaignFilterChange = (campaignId) => {
    setSelectedCampaignId(campaignId);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Handle search with campaign filter
  const handleSearch = (searchTerm) => {
    // You can implement search logic here if needed
    // For now, we'll just refresh with current filters
    fetchOffers(currentPage, perPage, selectedCampaignId);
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

  // Handle successful offer creation
  const handleOfferCreated = () => {
    // Refresh the offers list
    fetchOffers(currentPage, perPage, selectedCampaignId);
  };

  // Handle successful offer update
  const handleOfferUpdated = () => {
    // Refresh the offers list
    fetchOffers(currentPage, perPage, selectedCampaignId);
  };

  // Handle edit offer
  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setShowEditDialog(true);
  };

  // Handle close edit dialog
  const handleCloseEditDialog = () => {
    setShowEditDialog(false);
    setSelectedOffer(null);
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
      label: 'Campaign Name',
      render: (item) => (
        <div>
          <div className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">{item.name}</div>
          {item.offer_url && (
            <a
              href={item.offer_url}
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
      render: (item) => <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-gray-800">{item.country.english_name}</span>,
    },
    {
      key: 'payout_type',
      label: 'Payout Type',
      render: (item) => (
        <span className="fw-medium" style={{color: 'var(--theme-text-primary)'}}>
          {item.payout_type === 'fixed' ? 'Fixed' : 'Percentage'}
        </span>
      ),
    },
    {
      key: 'payout',
      label: 'Payout',
      type: 'currency',
      currencyKey: 'currency',
      render: (item) => {
        const currencySymbols = {
          usd: '$',
          eur: '€',
          gbp: '£',
        };
        const symbol = currencySymbols[item.currency?.toLowerCase()] || '$';
        return (
          <span className="fw-bold" style={{color: 'var(--theme-success-text)'}}>
            {symbol}
            {item.payout}
          </span>
        );
      },
    },
    {
      key: 'currency',
      label: 'Currency',
      render: (item) => (
        <span className="text-uppercase fs-12 fw-medium" style={{color: 'var(--theme-text-secondary)'}}>
          {item.currency}
        </span>
      ),
    },
    {
      key: 'is_active',
      label: 'Status',
      type: 'status',
      render: (item) => (
        <StatusBadge
          status={item.is_active ? 'Active' : 'Inactive'}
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
      label: 'Last Updated',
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
  ];

  // Define table actions
  const actions = [
    {
      icon: 'material-symbols:edit',
      title: 'Edit',
      colorType: 'edit',
      onClick: (item) => {
        handleEditOffer(item);
      },
    },
    // {
    //   icon: 'material-symbols:delete',
    //   title: 'Delete',
    //   colorType: 'delete',
    //   onClick: (item) => {
    //     console.log('Delete offer:', item);
    //     // TODO: Implement delete functionality
    //   },
    // },
    // {
    //   icon: 'material-symbols:visibility',
    //   title: 'View Details',
    //   colorType: 'view',
    //   onClick: (item) => {
    //     console.log('View offer details:', item);
    //     // TODO: Implement view details functionality
    //   },
    // },
    // {
    //   icon: 'material-symbols:more-vert',
    //   title: 'More Actions',
    //   colorType: 'more',
    //   onClick: (item) => {
    //     console.log('More actions for:', item);
    //     // TODO: Implement more actions functionality
    //   },
    // },
  ];

  return (
    <>
      <DataTable
        title="Offers Management"
        description="Manage and track all your offers ({total} total)"
        data={offers}
        columns={columns}
        loading={loading}
        totalCount={total}
        currentPage={currentPage}
        totalPages={totalPages}
        perPage={perPage}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onRefresh={() => fetchOffers(currentPage, perPage, selectedCampaignId)}
        showAddButton={true}
        addButtonText="Add New Offer"
        addButtonIcon="solar:add-circle-bold"
        onAddClick={() => setShowAddDialog(true)}
        emptyStateIcon="material-symbols:campaign"
        emptyStateTitle="No offers found"
        emptyStateDescription="Try adjusting your filters or search terms."
        actions={actions}
        searchable={true}
        searchPlaceholder="Search offers..."
        onSearch={handleSearch}
        campaignFilter={true}
        campaigns={campaigns}
        selectedCampaignId={selectedCampaignId}
        onCampaignFilterChange={handleCampaignFilterChange}
        campaignsLoading={campaignsLoading}
      />

      {/* Add Offer Dialog */}
      <AddOfferDialog isOpen={showAddDialog} onClose={() => setShowAddDialog(false)} onSuccess={handleOfferCreated} />

      {/* Edit Offer Dialog */}
      <AddOfferDialog isOpen={showEditDialog} onClose={handleCloseEditDialog} onSuccess={handleOfferUpdated} mode="edit" offerData={selectedOffer} />
    </>
  );
};

export default OffersLayer;
