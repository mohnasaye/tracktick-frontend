'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';
import DataTable from './ui/DataTable';
import {StatusBadge} from './ui/ProgressBar';

const ConversionsLayer = () => {
  const [conversions, setConversions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotal] = useState(0);

  // Fetch conversions from API
  const fetchConversions = async (page = 1, limit = 25) => {
    try {
      setLoading(true);

      const response = await apiClient.get(`/conversions?limit=${limit}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        const responseData = response.data.data || response.data;
        setConversions(responseData.data || responseData);
        setCurrentPage(responseData.current_page || 1);
        setTotalPages(responseData.last_page || 1);
        setPerPage(responseData.per_page || 25);
        setTotal(responseData.total || responseData.length || 0);
      }
    } catch (error) {
      console.log('Error fetching conversions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversions(currentPage, perPage);
  }, [currentPage, perPage]);

  // Handle search
  const handleSearch = (searchTerm) => {
    if (!searchTerm || searchTerm.trim() === '') {
      // If search is empty, fetch all conversions
      fetchConversions(currentPage, perPage);
      return;
    }

    // Filter conversions by campaign name
    const filteredConversions = conversions.filter((conversion) =>
      conversion.click?.campaign?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Update the displayed conversions
    setConversions(filteredConversions);
    setTotal(filteredConversions.length);
    setCurrentPage(1);
    setTotalPages(Math.ceil(filteredConversions.length / perPage));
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

  // Define table columns
  const columns = [
    {
      key: 'id',
      label: 'Conversion ID',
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
      key: 'payout',
      label: 'Payout',
      render: (item) => (
        <span className="fw-bold" style={{color: 'var(--theme-success-text)'}}>
          ${item.payout}
        </span>
      ),
    },
    {
      key: 'click.campaign.name',
      label: 'Campaign Name',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.campaign?.name || '-'}
          </div>
          <div className="text-xs text-gray-500">ID: {item.click?.campaign_id || '-'}</div>
        </div>
      ),
    },
    {
      key: 'click.offer.name',
      label: 'Offer Name',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.offer?.name || '-'}
          </div>
          <div className="text-xs text-gray-500">
            ${item.click?.offer?.payout || '-'} {item.click?.offer?.currency?.toUpperCase() || ''}
          </div>
        </div>
      ),
    },
    {
      key: 'click.lander.name',
      label: 'Lander Name',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.lander?.name || '-'}
          </div>
          <div className="text-xs text-gray-500 truncate" style={{maxWidth: '150px'}} title={item.click?.lander?.url}>
            {item.click?.lander?.url || '-'}
          </div>
        </div>
      ),
    },
    {
      key: 'click.campaign.plan.title',
      label: 'Plan Name',
      render: (item) => (
        <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-full">
          {item.click?.campaign?.plan?.title || '-'}
        </span>
      ),
    },
    {
      key: 'click.campaign.traffic_source.name',
      label: 'Traffic Source',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.campaign?.traffic_source?.name || '-'}
          </div>
          <div className="text-xs text-gray-500">{item.click?.campaign?.traffic_source?.adAccount?.account_name || '-'}</div>
        </div>
      ),
    },
    {
      key: 'click.campaign.cost',
      label: 'Campaign Cost',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-danger)'}}>
            ${item.click?.campaign?.cost || '-'}
          </div>
          <div className="text-xs text-gray-500">{item.click?.campaign?.costModel || '-'}</div>
        </div>
      ),
    },
    {
      key: 'click.device_type',
      label: 'Device & OS',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900 capitalize" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.device_type || '-'}
          </div>
          <div className="text-xs text-gray-500">
            {item.click?.os || '-'} • {item.click?.browser || '-'}
          </div>
        </div>
      ),
    },
    {
      key: 'click.click_time',
      label: 'Click Time',
      render: (item) => (
        <div className="text-sm text-gray-600">
          {item.click?.click_time
            ? new Date(item.click.click_time).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              })
            : '-'}
        </div>
      ),
    },
    {
      key: 'click.conversion_time',
      label: 'Conversion Time',
      render: (item) => (
        <div className="text-sm text-gray-600">
          {item.click?.conversion_time
            ? new Date(item.click.conversion_time).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              })
            : '-'}
        </div>
      ),
    },
    {
      key: 'click.ip',
      label: 'IP & Location',
      render: (item) => (
        <div className="text-sm">
          <div className="font-medium text-gray-900" style={{color: 'var(--theme-text-primary)'}}>
            {item.click?.ip || '-'}
          </div>
          <div className="text-xs text-gray-500">
            {item.click?.country || '-'} {item.click?.city ? `• ${item.click.city}` : ''}
          </div>
        </div>
      ),
    },
    {
      key: 'created_at',
      label: 'Created At',
      render: (item) => (
        <div className="text-sm text-gray-600">
          {item.created_at
            ? new Date(item.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
              })
            : '-'}
        </div>
      ),
    },
  ];

  // // Define table actions
  // const actions = [
  //   {
  //     icon: 'material-symbols:visibility',
  //     title: 'View Details',
  //     colorType: 'view',
  //     onClick: (item) => {
  //       console.log('View conversion details:', item);
  //       // TODO: Implement view details functionality
  //     },
  //   },
  //   {
  //     icon: 'material-symbols:more-vert',
  //     title: 'More Actions',
  //     colorType: 'more',
  //     onClick: (item) => {
  //       console.log('More actions for:', item);
  //       // TODO: Implement more actions functionality
  //     },
  //   },
  // ];

  return (
    <>
      <DataTable
        title="Conversions Management"
        description="Track and manage all your conversions ({total} total)"
        data={conversions}
        columns={columns}
        loading={loading}
        totalCount={total}
        currentPage={currentPage}
        totalPages={totalPages}
        perPage={perPage}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onRefresh={() => fetchConversions(currentPage, perPage)}
        showAddButton={false}
        emptyStateIcon="material-symbols:trending-up"
        emptyStateTitle="No conversions found"
        emptyStateDescription="Conversions will appear here once they are tracked."
        // actions={actions}
        searchable={true}
        searchPlaceholder="Search conversions..."
        onSearch={handleSearch}
      />
    </>
  );
};

export default ConversionsLayer;
