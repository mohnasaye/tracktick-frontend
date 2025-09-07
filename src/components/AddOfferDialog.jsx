'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormInput, FormSelect} from './TailwindForm';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const AddOfferDialog = ({isOpen, onClose, onSuccess, mode = 'add', offerData = null}) => {
  const [formData, setFormData] = useState({
    name: '',
    country_id: '',
    offer_url: '',
    payout_type: 'fixed',
    payout: '',
    currency: 'usd',
    is_active: true,
    affiliate_network_id: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [countriesLoading, setCountriesLoading] = useState(false);
  const [affiliateNetworks, setAffiliateNetworks] = useState([]);
  const [affiliateNetworksLoading, setAffiliateNetworksLoading] = useState(false);
  // Available currencies
  const currencies = [
    {value: 'usd', label: 'USD - US Dollar'},
    {value: 'eur', label: 'EUR - Euro'},
    {value: 'gbp', label: 'GBP - British Pound'},
  ];
  // console.log('countries -=-=>>', countries);
  // Fetch countries from API
  const fetchCountries = async () => {
    try {
      setCountriesLoading(true);
      const response = await apiClient.get('/country?limit=200', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setCountries(response.data.data);
      }
    } catch (error) {
      console.log('Error fetching countries:', error);
      // Fallback to empty array if API fails
      setCountries([]);
    } finally {
      setCountriesLoading(false);
    }
  };

  // Fetch affiliate networks from API
  const fetchAffiliateNetworks = async () => {
    try {
      setAffiliateNetworksLoading(true);
      const response = await apiClient.get('/affiliate_networks?limit=200', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setAffiliateNetworks(response.data.data.data || []);
      }
    } catch (error) {
      console.log('Error fetching affiliate networks:', error);
      // Fallback to empty array if API fails
      setAffiliateNetworks([]);
    } finally {
      setAffiliateNetworksLoading(false);
    }
  };

  // Populate form data when editing
  useEffect(() => {
    if (offerData && mode === 'edit' && isOpen) {
      setFormData({
        name: offerData.name || '',
        country_id: offerData.country_id || '',
        offer_url: offerData.offer_url || '',
        payout_type: offerData.payout_type || 'fixed',
        payout: offerData.payout || '',
        currency: offerData.currency || 'usd',
        is_active: offerData.is_active === '1' || offerData.is_active === true,
        affiliate_network_id: offerData.affiliate_network_id || '',
      });
      setErrors({});
    }
  }, [offerData, mode, isOpen]);

  // Reset form when switching between add/edit modes
  useEffect(() => {
    if (isOpen && mode === 'add') {
      setFormData({
        name: '',
        country_id: '',
        offer_url: '',
        payout_type: 'fixed',
        payout: '',
        currency: 'usd',
        is_active: true,
        affiliate_network_id: '',
      });
      setErrors({});
    }
  }, [isOpen, mode]);

  // Fetch countries and affiliate networks when component mounts or dialog opens
  useEffect(() => {
    if (isOpen) {
      if (countries.length === 0) {
        fetchCountries();
      }
      if (affiliateNetworks.length === 0) {
        fetchAffiliateNetworks();
      }
    }
  }, [isOpen]);

  // Handle input changes
  const handleInputChange = (e) => {
    const {name, value, type, checked} = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Offer name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Offer name must be at least 3 characters';
    }

    // Country validation
    if (!formData.country_id.trim()) {
      newErrors.country_id = 'Please select a country';
    }

    // Offer URL validation
    if (!formData.offer_url.trim()) {
      newErrors.offer_url = 'Offer URL is required';
    } else {
      try {
        new URL(formData.offer_url);
      } catch {
        newErrors.offer_url = 'Please enter a valid URL';
      }
    }

    // Payout validation
    if (!formData.payout.toString().trim()) {
      newErrors.payout = 'Payout amount is required';
    } else {
      const payoutNum = parseFloat(formData.payout);
      if (isNaN(payoutNum)) {
        newErrors.payout = 'Please enter a valid number';
      } else if (payoutNum < 0) {
        newErrors.payout = 'Payout amount cannot be negative';
      }
    }

    // Affiliate Network validation (optional)
    // No validation needed as it's optional

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    const payload = {
      ...formData,
      payout: parseFloat(formData.payout),
      is_active: formData.is_active ? '1' : '0',
      // Only include affiliate_network_id if it's not empty
      ...(formData.affiliate_network_id && {affiliate_network_id: formData.affiliate_network_id}),
    };

    try {
      let response;

      if (mode === 'edit' && offerData) {
        // Update existing offer
        response = await apiClient.post(`/offers/${offerData.id}/edit`, payload, {
          baseURL: API_BASES.USER_V1,
        });
      } else {
        // Create new offer
        response = await apiClient.post('/offers/add', payload, {
          baseURL: API_BASES.USER_V1,
        });
      }

      if (response.data && !response.data.error) {
        // Reset form only for add mode
        if (mode === 'add') {
          setFormData({
            name: '',
            country_id: '',
            offer_url: '',
            payout_type: 'fixed',
            payout: '',
            currency: 'usd',
            is_active: true,
            affiliate_network_id: '',
          });
          setErrors({});
        }

        // Call success callback and close modal
        if (onSuccess) {
          onSuccess();
        }
        onClose();
      } else {
        // Handle API errors
        const errorMessage = mode === 'edit' ? 'Failed to update offer' : 'Failed to create offer';
        setErrors({submit: response.data?.message || errorMessage});
      }
    } catch (error) {
      console.error(`Error ${mode === 'edit' ? 'updating' : 'creating'} offer:`, error);
      const errorMessage = mode === 'edit' ? 'Failed to update offer' : 'An unexpected error occurred';
      setErrors({submit: errorMessage});
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    // Reset form data only for add mode
    if (mode === 'add') {
      setFormData({
        name: '',
        country_id: '',
        offer_url: '',
        payout_type: 'fixed',
        payout: '',
        currency: 'usd',
        is_active: true,
        affiliate_network_id: '',
      });
      setErrors({});
    }
    onClose();
  };

  const modalFooter = (
    <div className="flex gap-3">
      <ModalButton variant="secondary" onClick={handleCancel} disabled={loading}>
        Cancel
      </ModalButton>
      <ModalButton variant="primary" onClick={handleSubmit} disabled={loading}>
        {loading ? (
          <>
            <Icon icon="eos-icons:loading" className="mr-2" />
            {mode === 'edit' ? 'Updating...' : 'Creating...'}
          </>
        ) : (
          <>
            <Icon icon={mode === 'edit' ? 'material-symbols:edit' : 'solar:add-circle-bold'} className="mr-2" />
            {mode === 'edit' ? 'Update Offer' : 'Create Offer'}
          </>
        )}
      </ModalButton>
    </div>
  );

  return (
    <TailwindModal isOpen={isOpen} onClose={handleCancel} title={mode === 'edit' ? 'Edit Offer' : 'Add New Offer'} size="lg" footer={modalFooter}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Submit Error */}
        {errors.submit && (
          <div className="bg-red-100 dark:bg-red-900/30 border-2 border-red-500 dark:border-red-400 rounded-md p-4">
            <div className="flex">
              <Icon icon="solar:danger-circle-bold" className="h-5 w-5 text-red-600 dark:text-red-400" />
              <div className="ml-3">
                <p className="text-sm text-red-800 dark:text-red-200 font-bold">{errors.submit}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Offer Name */}
          <FormGroup>
            <FormLabel htmlFor="name" required>
              Offer Name
            </FormLabel>
            <FormInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter offer name"
              error={errors.name}
              required
            />
          </FormGroup>

          {/* Country ID */}
          <FormGroup>
            <FormLabel htmlFor="country_id" required>
              Country
            </FormLabel>
            <FormSelect
              id="country_id"
              name="country_id"
              value={formData.country_id}
              onChange={handleInputChange}
              error={errors.country_id}
              disabled={countriesLoading}
              required>
              <option value="">{countriesLoading ? 'Loading countries...' : 'Select a country'}</option>
              {countries.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.english_name}
                </option>
              ))}
            </FormSelect>
            {countriesLoading && (
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                Loading countries...
              </div>
            )}
          </FormGroup>
        </div>

        {/* Offer URL */}
        <FormGroup>
          <FormLabel htmlFor="offer_url" required>
            Offer URL
          </FormLabel>
          <FormInput
            id="offer_url"
            name="offer_url"
            type="url"
            value={formData.offer_url}
            onChange={handleInputChange}
            placeholder="https://example.com/offer"
            error={errors.offer_url}
            required
          />
        </FormGroup>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Payout Type */}
          <FormGroup>
            <FormLabel htmlFor="payout_type" required>
              Payout Type
            </FormLabel>
            <FormSelect
              id="payout_type"
              name="payout_type"
              value={formData.payout_type}
              onChange={handleInputChange}
              error={errors.payout_type}
              required>
              <option value="fixed">Fixed</option>
              <option value="percentage">Percentage</option>
            </FormSelect>
          </FormGroup>

          {/* Payout Amount */}
          <FormGroup>
            <FormLabel htmlFor="payout" required>
              Payout Amount
            </FormLabel>
            <FormInput
              id="payout"
              name="payout"
              type="number"
              step="0.01"
              min="0"
              value={formData.payout}
              onChange={handleInputChange}
              placeholder="0.00"
              error={errors.payout}
              required
            />
          </FormGroup>

          {/* Currency */}
          <FormGroup>
            <FormLabel htmlFor="currency" required>
              Currency
            </FormLabel>
            <FormSelect id="currency" name="currency" value={formData.currency} onChange={handleInputChange} error={errors.currency} required>
              {currencies.map((currency) => (
                <option key={currency.value} value={currency.value}>
                  {currency.label}
                </option>
              ))}
            </FormSelect>
          </FormGroup>
        </div>

        {/* Affiliate Network */}
        <FormGroup>
          <FormLabel htmlFor="affiliate_network_id">Affiliate Network (Optional)</FormLabel>
          <FormSelect
            id="affiliate_network_id"
            name="affiliate_network_id"
            value={formData.affiliate_network_id}
            onChange={handleInputChange}
            error={errors.affiliate_network_id}
            disabled={affiliateNetworksLoading}>
            <option value="">{affiliateNetworksLoading ? 'Loading affiliate networks...' : 'Select an affiliate network (optional)'}</option>
            {affiliateNetworks.map((network) => (
              <option key={network.id} value={network.id}>
                {network.name}
              </option>
            ))}
          </FormSelect>
          {affiliateNetworksLoading && (
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              Loading affiliate networks...
            </div>
          )}
        </FormGroup>

        {/* Status */}
        <FormGroup>
          <div className="flex items-center">
            <input
              id="is_active"
              name="is_active"
              type="checkbox"
              checked={formData.is_active}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <FormLabel htmlFor="is_active" className="ml-2 mb-0">
              Active Offer
            </FormLabel>
          </div>
          <p className="text-sm text-gray-500 mt-1">Check this box to make the offer active immediately</p>
        </FormGroup>
      </form>
    </TailwindModal>
  );
};

export default AddOfferDialog;
