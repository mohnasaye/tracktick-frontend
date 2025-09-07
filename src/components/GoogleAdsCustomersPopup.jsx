'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormSelect} from './TailwindForm';
import {googleAdsService} from '@/lib/api/googleAds';
import {useToast} from '@/contexts/ToastContext';

const GoogleAdsCustomersPopup = ({isOpen, onClose, adAccountId, onCustomerSaved}) => {
  const [managers, setManagers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [loading, setLoading] = useState(false);
  const [managersLoading, setManagersLoading] = useState(true);
  const {toast} = useToast();

  // Fetch managers data when popup opens
  useEffect(() => {
    if (isOpen && adAccountId && adAccountId.trim() !== '') {
      fetchManagers();
    }
  }, [isOpen, adAccountId]);

  // Reset state when popup closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedCustomer('');
      setManagers([]);
    }
  }, [isOpen]);

  const fetchManagers = async () => {
    if (!adAccountId || adAccountId.trim() === '') {
      toast.error('Invalid ad account ID');
      return;
    }

    try {
      setManagersLoading(true);
      const response = await googleAdsService.getManagers(adAccountId);
      if (response && !response.error) {
        setManagers(response.data || []);
      } else {
        toast.error(response?.message || 'Failed to fetch managers data');
      }
    } catch (error) {
      console.error('Error fetching managers:', error);
      toast.error('Failed to fetch managers data');
    } finally {
      setManagersLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedCustomer) {
      toast.error('Please select a customer');
      return;
    }

    if (!adAccountId || adAccountId.trim() === '') {
      toast.error('Invalid ad account ID');
      return;
    }

    setLoading(true);

    try {
      const response = await googleAdsService.saveManager(adAccountId, selectedCustomer);

      if (response && !response.error) {
        toast.success('Customer saved successfully');

        // Call onCustomerSaved callback if provided
        if (onCustomerSaved) {
          onCustomerSaved();
        } else {
          console.log('onCustomerSaved callback not provided');
        }

        // Close popup after a short delay to ensure callback is executed
        setTimeout(() => {
          onClose();
        }, 100);
      } else {
        toast.error(response?.message || 'Failed to save customer');
      }
    } catch (error) {
      console.error('Error saving customer:', error);
      toast.error('Failed to save customer');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setSelectedCustomer('');
    onClose();
  };

  // Get all customers from all managers
  const allCustomers = managers.reduce((acc, manager) => {
    if (manager.customers && Array.isArray(manager.customers)) {
      return [...acc, ...manager.customers];
    }
    return acc;
  }, []);

  // Check if there are any customers available
  const hasCustomers = allCustomers.length > 0;

  return (
    <TailwindModal
      isOpen={isOpen}
      onClose={handleCancel}
      title="Select Google Ads Customer"
      size="md"
      footer={
        <div className="flex justify-end space-x-3">
          <ModalButton variant="secondary" onClick={handleCancel} disabled={loading}>
            Cancel
          </ModalButton>
          <ModalButton variant="primary" onClick={handleSave} disabled={loading || !selectedCustomer}>
            {loading ? 'Saving...' : 'Save'}
          </ModalButton>
        </div>
      }>
      <div className="space-y-6">
        {managersLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-400">Loading customers...</span>
          </div>
        ) : managers.length === 0 ? (
          <div className="text-center py-8">
            <Icon icon="material-symbols:info-outline" className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No managers found for this ad account.</p>
          </div>
        ) : !hasCustomers ? (
          <div className="text-center py-8">
            <Icon icon="material-symbols:warning-outline" className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No customers found for the available managers.</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Please contact your administrator to set up customers.</p>
          </div>
        ) : (
          <>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-4">
              <div className="flex">
                <Icon icon="material-symbols:info" className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div className="ml-3">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Please select a customer from the list below to continue with the Google Ads integration.
                  </p>
                </div>
              </div>
            </div>

            <FormGroup>
              <FormLabel htmlFor="customer" required>
                Select Customer
              </FormLabel>
              <FormSelect id="customer" name="customer" value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)} required>
                <option value="">Choose a customer</option>
                {allCustomers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    Customer: {customer?.name || customer?.customer_id}
                  </option>
                ))}
              </FormSelect>
            </FormGroup>

            {managers.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-md p-4">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Available Managers</h4>
                <div className="space-y-2">
                  {managers.map((manager) => (
                    <div key={manager.id} className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">{manager.name}</span>
                      {manager.test_account && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200">
                          Test Account
                        </span>
                      )}
                      <span className="ml-2">({manager.customers?.length || 0} customers)</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </TailwindModal>
  );
};

export default GoogleAdsCustomersPopup;
