'use client';
import React, {useState, useEffect} from 'react';
import {useParams, useRouter} from 'next/navigation';
import {Icon} from '@iconify/react';
import Breadcrumb from '@/components/Breadcrumb';
import AddOfferDialog from '@/components/AddOfferDialog';
import MasterLayout from '@/masterLayout/MasterLayout';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const EditOfferPage = () => {
  const params = useParams();
  const router = useRouter();
  const {offerId} = params;

  const [offerData, setOfferData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  // Fetch offer data
  const fetchOfferData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get(`/offers/${offerId}`, {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setOfferData(response.data.data || response.data);
        setShowEditDialog(true);
      } else {
        setError(response.data?.message || 'Failed to fetch offer data');
      }
    } catch (error) {
      console.error('Error fetching offer:', error);
      setError('An unexpected error occurred while fetching offer data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (offerId) {
      fetchOfferData();
    }
  }, [offerId]);

  // Handle successful update
  const handleOfferUpdated = () => {
    // Redirect back to offers list
    router.push('/offers');
  };

  // Handle close dialog
  const handleCloseDialog = () => {
    // Redirect back to offers list
    router.push('/offers');
  };

  if (loading) {
    return (
      <MasterLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading offer data...</p>
          </div>
        </div>
      </MasterLayout>
    );
  }

  if (error) {
    return (
      <MasterLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icon icon="solar:danger-circle-bold" className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Offer</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => router.push('/offers')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Back to Offers
            </button>
          </div>
        </div>
      </MasterLayout>
    );
  }

  return (
    <>
      <MasterLayout>
        <Breadcrumb
          title="Edit Offer"
          items={[
            {label: 'Offers', href: '/offers'},
            {label: 'Edit Offer', href: '#'},
          ]}
        />

        <div className="container mx-auto px-4 py-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Offer</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Modify the offer details below</p>
              </div>
              <button
                onClick={() => router.push('/offers')}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Icon icon="material-symbols:arrow-back" className="h-5 w-5" />
              </button>
            </div>

            {offerData && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Current Offer Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Name:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">{offerData.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Status:</span>
                    <span
                      className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                        offerData.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                      {offerData.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Payout:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">
                      {offerData.payout} {offerData.currency?.toUpperCase()} ({offerData.payout_type})
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Country:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">{offerData.english_name || offerData.country_id}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The edit dialog will open automatically. You can modify the offer details and save your changes.
              </p>
              <button
                onClick={() => setShowEditDialog(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                <Icon icon="material-symbols:edit" className="h-5 w-5 mr-2" />
                Edit Offer
              </button>
            </div>
          </div>
        </div>

        {/* Edit Offer Dialog */}
        <AddOfferDialog isOpen={showEditDialog} onClose={handleCloseDialog} onSuccess={handleOfferUpdated} mode="edit" offerData={offerData} />
      </MasterLayout>
    </>
  );
};

export default EditOfferPage;
