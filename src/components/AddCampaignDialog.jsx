'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormInput, FormSelect} from './TailwindForm';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const AddCampaignDialog = ({isOpen, onClose, onSuccess, mode = 'add', campaignData = null, isLoading = false}) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    status: 'PAUSED',
    offers: [{id: '', weight: 100}],
    cost: '',
    model_cost: '',
    costModel: 'cpc',
    trafficType: 'social',
    traffic_source_id: '',
    tracking_url: '',
    start_date: '',
    end_date: '',
    external_id: '',
    plan: '',
    created_at: '',
    updated_at: '',
    first_page_url: '',
    landers: [{id: '', weight: 100}],
  });

  console.log('formData --=>>', formData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [campaignInfo, setCampaignInfo] = useState({
    offers: [],
    landers: [],
    trafficSources: [],
  });
  const [campaignInfoLoading, setCampaignInfoLoading] = useState(false);

  // Fetch campaign info when component mounts or dialog opens
  useEffect(() => {
    if (isOpen) {
      fetchCampaignInfo();
    }
  }, [isOpen]);

  // Reset form when dialog opens or populate data for edit mode
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && campaignData) {
        // Populate form with existing campaign data
        setFormData({
          id: campaignData.id || '',
          name: campaignData.name || '',
          status: campaignData.status || 'PAUSED',
          offers:
            campaignData.offers?.length > 0
              ? campaignData.offers.map((offer) => ({
                  id: offer.id || '',
                  weight: offer.weight || 100,
                }))
              : [{id: '', weight: 100}],
          cost: campaignData.cost !== undefined && campaignData.cost !== null ? campaignData.cost : '',
          model_cost: campaignData.model_cost !== undefined && campaignData.model_cost !== null ? campaignData.model_cost : '',
          costModel: campaignData.costModel || 'cpc',
          trafficType: campaignData.trafficType || 'social',
          traffic_source_id: campaignData.traffic_source?.id || '',
          tracking_url: campaignData.tracking_url || '',
          start_date: campaignData.start_date || '',
          end_date: campaignData.end_date || '',
          external_id: campaignData.external_id || '',
          plan: campaignData.plan || '',
          created_at: campaignData.created_at || '',
          updated_at: campaignData.updated_at || '',
          first_page_url: campaignData.first_page_url || '',
          landers:
            campaignData.landers?.length > 0
              ? campaignData.landers.map((lander) => ({
                  id: lander.id || '',
                  weight: lander.weight || 100,
                }))
              : [{id: '', weight: 100}],
        });
      } else {
        // Reset form for add mode
        setFormData({
          id: '',
          name: '',
          status: 'PAUSED',
          offers: [{id: '', weight: 100}],
          cost: '',
          model_cost: '',
          costModel: 'cpc',
          trafficType: 'social',
          traffic_source_id: '',
          tracking_url: '',
          start_date: '',
          end_date: '',
          external_id: '',
          plan: '',
          created_at: '',
          updated_at: '',
          first_page_url: '',
          landers: [{id: '', weight: 100}],
        });
      }
      setErrors({});
    }
  }, [isOpen, mode, campaignData]);

  // Fetch campaign info from API
  const fetchCampaignInfo = async () => {
    try {
      setCampaignInfoLoading(true);
      const response = await apiClient.get('/campaigns/info?limit=100', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setCampaignInfo({
          offers: response.data.data.offers?.data || [],
          landers: response.data.data.landers?.data || [],
          trafficSources: response.data.data.trafficSources?.data || [],
        });
      }
    } catch (error) {
      console.error('Error fetching campaign info:', error);
      setErrors({submit: 'Failed to load campaign options'});
    } finally {
      setCampaignInfoLoading(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const {name, value} = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Handle offer/lander changes
  const handleOfferChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      offers: prev.offers.map((offer, i) => (i === index ? {...offer, [field]: value} : offer)),
    }));

    // Clear errors
    if (errors[`offers_${index}_${field}`]) {
      setErrors((prev) => ({
        ...prev,
        [`offers_${index}_${field}`]: '',
      }));
    }
  };

  const handleLanderChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      landers: prev.landers.map((lander, i) => (i === index ? {...lander, [field]: value} : lander)),
    }));

    // Clear errors
    if (errors[`landers_${index}_${field}`]) {
      setErrors((prev) => ({
        ...prev,
        [`landers_${index}_${field}`]: '',
      }));
    }
  };

  // Add new offer/lander
  const addOffer = () => {
    setFormData((prev) => ({
      ...prev,
      offers: [...prev.offers, {id: '', weight: 100}],
    }));
  };

  const addLander = () => {
    setFormData((prev) => ({
      ...prev,
      landers: [...prev.landers, {id: '', weight: 100}],
    }));
  };

  // Remove offer/lander
  const removeOffer = (index) => {
    if (formData.offers.length > 1) {
      setFormData((prev) => ({
        ...prev,
        offers: prev.offers.filter((_, i) => i !== index),
      }));
    }
  };

  const removeLander = (index) => {
    if (formData.landers.length > 1) {
      setFormData((prev) => ({
        ...prev,
        landers: prev.landers.filter((_, i) => i !== index),
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Campaign name is required';
    }

    // Date validation (only required for new campaigns)
    if (mode === 'add') {
      if (!formData.start_date) {
        newErrors.start_date = 'Start date is required';
      }
      if (!formData.end_date) {
        newErrors.end_date = 'End date is required';
      }
    }
    if (formData.start_date && formData.end_date && new Date(formData.start_date) >= new Date(formData.end_date)) {
      newErrors.end_date = 'End date must be after start date';
    }

    // Status validation
    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    // Offers validation
    if (!formData.offers || formData.offers.length === 0) {
      newErrors.offers = 'At least one offer is required';
    } else {
      formData.offers.forEach((offer, index) => {
        if (!offer.id) {
          newErrors[`offers_${index}_id`] = `Offer ${index + 1} is required`;
        }
        if (!offer.weight || offer.weight <= 0) {
          newErrors[`offers_${index}_weight`] = `Offer ${index + 1} weight must be greater than 0`;
        }
      });
    }

    // Cost validation
    if (formData.cost && formData.cost <= 0) {
      newErrors.cost = 'Cost must be greater than 0';
    }

    // Model cost validation
    if (formData.model_cost && formData.model_cost <= 0) {
      newErrors.model_cost = 'Model cost must be greater than 0';
    }

    // Cost model validation
    if (!formData.costModel) {
      newErrors.costModel = 'Cost model is required';
    }

    // Traffic type validation
    if (!formData.trafficType) {
      newErrors.trafficType = 'Traffic type is required';
    }

    // Traffic source validation
    if (!formData.traffic_source_id) {
      newErrors.traffic_source_id = 'Traffic source is required';
    }

    // Landers validation
    if (!formData.landers || formData.landers.length === 0) {
      newErrors.landers = 'At least one lander is required';
    } else {
      formData.landers.forEach((lander, index) => {
        if (!lander.id) {
          newErrors[`landers_${index}_id`] = `Lander ${index + 1} is required`;
        }
        if (!lander.weight || lander.weight <= 0) {
          newErrors[`landers_${index}_weight`] = `Lander ${index + 1} weight must be greater than 0`;
        }
      });
    }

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

    try {
      const payload = {
        name: formData.name.trim(),
        status: formData.status,
        offers: formData.offers.map((offer) => ({
          id: offer.id,
          weight: parseInt(offer.weight),
        })),
        cost: formData.cost ? parseFloat(formData.cost) : undefined,
        model_cost: formData.model_cost ? parseFloat(formData.model_cost) : undefined,
        costModel: formData.costModel,
        start_date: formData.start_date,
        end_date: formData.end_date,
        trafficType: formData.trafficType,
        traffic_source_id: formData.traffic_source_id,
        tracking_url: formData.tracking_url,
        external_id: formData.external_id,
        plan: formData.plan,
        first_page_url: formData.first_page_url,
        landers: formData.landers.map((lander) => ({
          id: lander.id,
          weight: parseInt(lander.weight),
        })),
      };

      let response;
      if (mode === 'edit' && campaignData) {
        // Update existing campaign
        response = await apiClient.post(`/campaigns/${campaignData.id}/edit`, payload, {
          baseURL: API_BASES.USER_V1,
        });
      } else {
        // Create new campaign
        response = await apiClient.post('/campaigns/add', payload, {
          baseURL: API_BASES.USER_V1,
        });
      }

      if (response.data && !response.data.error) {
        // Success
        if (onSuccess) {
          onSuccess();
        }
        onClose();
      } else {
        // API returned an error
        const errorMessage = response.data?.message || (mode === 'edit' ? 'Failed to update campaign' : 'Failed to create campaign');
        setErrors({submit: errorMessage});
      }
    } catch (error) {
      console.error('Error creating campaign:', error);

      if (error.response?.data?.message) {
        setErrors({submit: error.response.data.message});
      } else if (error.response?.data?.errors) {
        // Handle validation errors from API
        const apiErrors = {};
        Object.keys(error.response.data.errors).forEach((key) => {
          apiErrors[key] = error.response.data.errors[key][0];
        });
        setErrors(apiErrors);
      } else {
        setErrors({submit: mode === 'edit' ? 'An error occurred while updating the campaign' : 'An error occurred while creating the campaign'});
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    if (!loading) {
      onClose();
    }
  };
  // Get current date for date inputs
  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <TailwindModal isOpen={isOpen} onClose={handleCancel} title={mode === 'edit' ? 'Edit Campaign' : 'Add New Campaign'} size="xl">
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

        {/* Loading Indicator for Edit Mode */}
        {mode === 'edit' && isLoading && (
          <div className="bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500 dark:border-blue-400 rounded-md p-4">
            <div className="flex items-center">
              <Icon icon="solar:refresh-bold" className="h-5 w-5 text-blue-600 dark:text-blue-400 animate-spin mr-3" />
              <div>
                <p className="text-sm text-blue-800 dark:text-blue-200 font-bold">Loading campaign data...</p>
                <p className="text-xs text-blue-600 dark:text-blue-300">Please wait while we fetch the latest campaign information.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campaign Name */}
          <FormGroup className="md:col-span-2">
            <FormLabel htmlFor="name" required>
              Campaign Name
            </FormLabel>
            <FormInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter campaign name"
              error={errors.name}
              required
              disabled={mode === 'edit' && isLoading}
            />
          </FormGroup>

          {/* Start Date */}

          {mode === 'add' && (
            <FormGroup>
              <FormLabel htmlFor="start_date" required={mode === 'add'}>
                Start Date {mode === 'edit' && <span className="text-gray-500 text-sm">(Optional)</span>}
              </FormLabel>
              <FormInput
                id="start_date"
                name="start_date"
                type="date"
                value={formData.start_date}
                onChange={handleInputChange}
                min={getCurrentDate()}
                error={errors.start_date}
                required={mode === 'add'}
                disabled={mode === 'edit' && isLoading}
              />
            </FormGroup>
          )}

          {mode === 'add' && (
            // End Date
            <FormGroup>
              <FormLabel htmlFor="end_date" required={mode === 'add'}>
                End Date {mode === 'edit' && <span className="text-sm text-gray-500">(Optional)</span>}
              </FormLabel>
              <FormInput
                id="end_date"
                name="end_date"
                type="date"
                value={formData.end_date}
                onChange={handleInputChange}
                min={formData.start_date || getCurrentDate()}
                error={errors.end_date}
                required={mode === 'add'}
                disabled={mode === 'edit' && isLoading}
              />
            </FormGroup>
          )}
          {/* Status */}
          <FormGroup>
            <FormLabel htmlFor="status" required>
              Status
            </FormLabel>
            <FormSelect
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              error={errors.status}
              required
              disabled={mode === 'edit' && isLoading}>
              <option value="">Select status</option>
              <option value="PAUSED">PAUSED</option>
            </FormSelect>
          </FormGroup>

          {/* Cost Model */}
          <FormGroup>
            <FormLabel htmlFor="costModel" required>
              Cost Model
            </FormLabel>
            <FormSelect
              id="costModel"
              name="costModel"
              value={formData.costModel}
              onChange={handleInputChange}
              error={errors.costModel}
              required
              disabled={mode === 'edit' && isLoading}>
              <option value="">Select cost model</option>
              <option value="cpc">CPC (Cost Per Click)</option>
              <option value="cpm">CPM (Cost Per Mille)</option>
              <option value="cpa">CPA (Cost Per Action)</option>
              <option value="cpl">CPL (Cost Per Lead)</option>
              <option value="cpv">CPV (Cost Per View)</option>
              <option value="cpi">CPI (Cost Per Install)</option>
              <option value="flat">Flat Rate</option>
            </FormSelect>
          </FormGroup>

          {/* Traffic Type */}
          <FormGroup>
            <FormLabel htmlFor="trafficType" required>
              Traffic Type
            </FormLabel>
            <FormSelect
              id="trafficType"
              name="trafficType"
              value={formData.trafficType}
              onChange={handleInputChange}
              error={errors.trafficType}
              required
              disabled={mode === 'edit' && isLoading}>
              <option value="">Select traffic type</option>
              <option value="search">Search</option>
              <option value="pop">Pop</option>
              <option value="push">Push</option>
              <option value="banner">Banner</option>
              <option value="social">Social</option>
              <option value="native">Native</option>
              <option value="email">Email</option>
              <option value="video">Video</option>
              <option value="inapp">In-App</option>
            </FormSelect>
          </FormGroup>

          {/* Traffic Source */}
          <FormGroup>
            <FormLabel htmlFor="traffic_source_id" required>
              Traffic Source
            </FormLabel>
            <FormSelect
              id="traffic_source_id"
              name="traffic_source_id"
              value={formData.traffic_source_id}
              onChange={handleInputChange}
              error={errors.traffic_source_id}
              required
              disabled={campaignInfoLoading || (mode === 'edit' && isLoading)}>
              <option value="">Select traffic source</option>
              {campaignInfo.trafficSources.map((source) => (
                <option key={source.id} value={source.id}>
                  {source.name || source.id}
                </option>
              ))}
            </FormSelect>
            {campaignInfoLoading && <div className="text-sm text-gray-500 mt-1">Loading traffic sources...</div>}
          </FormGroup>
        </div>

        {/* Cost Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cost */}
          <FormGroup>
            <FormLabel htmlFor="cost">Cost</FormLabel>
            <FormInput
              id="cost"
              name="cost"
              type="number"
              min="0"
              step="0.01"
              value={formData.cost}
              onChange={handleInputChange}
              placeholder="0.00"
              error={errors.cost}
              disabled={mode === 'edit' && isLoading}
            />
          </FormGroup>

          {/* Model Cost */}
          <FormGroup>
            <FormLabel htmlFor="model_cost">Model Cost</FormLabel>
            <FormInput
              id="model_cost"
              name="model_cost"
              type="number"
              min="0"
              step="0.01"
              value={formData.model_cost}
              onChange={handleInputChange}
              placeholder="0.00"
              error={errors.model_cost}
              disabled={mode === 'edit' && isLoading}
            />
          </FormGroup>
        </div>

        {/* Offers Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Offers</h3>
            <button
              type="button"
              onClick={addOffer}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={mode === 'edit' && isLoading}>
              <Icon icon="solar:add-circle-bold" className="h-4 w-4 mr-2" />
              Add Offer
            </button>
          </div>

          {formData.offers.map((offer, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              {/* Offer Selection - 60% */}
              <FormGroup className="md:col-span-3">
                <FormLabel htmlFor={`offer_${index}_id`} required>
                  Offer {index + 1}
                </FormLabel>
                <FormSelect
                  id={`offer_${index}_id`}
                  value={offer.id}
                  onChange={(e) => handleOfferChange(index, 'id', e.target.value)}
                  error={errors[`offers_${index}_id`]}
                  required
                  disabled={campaignInfoLoading || (mode === 'edit' && isLoading)}>
                  <option value="">Select offer</option>
                  {campaignInfo.offers.map((offerOption) => (
                    <option key={offerOption.id} value={offerOption.id}>
                      {offerOption.name || offerOption.id}
                    </option>
                  ))}
                </FormSelect>
                {errors[`offers_${index}_id`] && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors[`offers_${index}_id`]}</p>}
              </FormGroup>

              {/* Offer Weight - 25% */}
              <FormGroup className="md:col-span-2">
                <FormLabel htmlFor={`offer_${index}_weight`} required>
                  Weight
                </FormLabel>
                <FormInput
                  id={`offer_${index}_weight`}
                  type="number"
                  min="1"
                  max="100"
                  value={offer.weight}
                  onChange={(e) => handleOfferChange(index, 'weight', e.target.value)}
                  placeholder="100"
                  error={errors[`offers_${index}_weight`]}
                  required
                  disabled={mode === 'edit' && isLoading}
                />
                {errors[`offers_${index}_weight`] && (
                  <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors[`offers_${index}_weight`]}</p>
                )}
              </FormGroup>

              {/* Remove Button - 15% */}
              <div className="md:col-span-1 flex items-end justify-center">
                {formData.offers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeOffer(index)}
                    className="inline-flex items-center justify-center w-10 h-10 border border-red-300 text-sm leading-4 font-medium rounded-md text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:bg-red-900/30 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={mode === 'edit' && isLoading}>
                    <Icon icon="solar:trash-bin-trash-bold" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Landers Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Landers</h3>
            <button
              type="button"
              onClick={addLander}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={mode === 'edit' && isLoading}>
              <Icon icon="solar:add-circle-bold" className="h-4 w-4 mr-2" />
              Add Lander
            </button>
          </div>

          {formData.landers.map((lander, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              {/* Lander Selection - 60% */}
              <FormGroup className="md:col-span-3">
                <FormLabel htmlFor={`lander_${index}_id`} required>
                  Lander {index + 1}
                </FormLabel>
                <FormSelect
                  id={`lander_${index}_id`}
                  value={lander.id}
                  onChange={(e) => handleLanderChange(index, 'id', e.target.value)}
                  error={errors[`landers_${index}_id`]}
                  required
                  disabled={campaignInfoLoading || (mode === 'edit' && isLoading)}>
                  <option value="">Select lander</option>
                  {campaignInfo.landers.map((landerOption) => (
                    <option key={landerOption.id} value={landerOption.id}>
                      {landerOption.name || landerOption.id}
                    </option>
                  ))}
                </FormSelect>
                {errors[`landers_${index}_id`] && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors[`landers_${index}_id`]}</p>}
              </FormGroup>

              {/* Lander Weight - 25% */}
              <FormGroup className="md:col-span-2">
                <FormLabel htmlFor={`lander_${index}_weight`} required>
                  Weight
                </FormLabel>
                <FormInput
                  id={`lander_${index}_weight`}
                  type="number"
                  min="1"
                  max="100"
                  value={lander.weight}
                  onChange={(e) => handleLanderChange(index, 'weight', e.target.value)}
                  placeholder="100"
                  error={errors[`landers_${index}_weight`]}
                  required
                  disabled={mode === 'edit' && isLoading}
                />
                {errors[`landers_${index}_weight`] && (
                  <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors[`landers_${index}_weight`]}</p>
                )}
              </FormGroup>

              {/* Remove Button - 15% */}
              <div className="md:col-span-1 flex items-end justify-center">
                {formData.landers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLander(index)}
                    className="inline-flex items-center justify-center w-10 h-10 border border-red-300 text-sm leading-4 font-medium rounded-md text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:bg-red-900/30 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={mode === 'edit' && isLoading}>
                    <Icon icon="solar:trash-bin-trash-bold" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <ModalButton type="button" variant="secondary" onClick={handleCancel} disabled={loading || (mode === 'edit' && isLoading)}>
            Cancel
          </ModalButton>
          <ModalButton type="submit" variant="primary" loading={loading} disabled={loading || (mode === 'edit' && isLoading)}>
            {loading ? (mode === 'edit' ? 'Updating...' : 'Creating...') : mode === 'edit' ? 'Update Campaign' : 'Create Campaign'}
          </ModalButton>
        </div>
      </form>
    </TailwindModal>
  );
};

export default AddCampaignDialog;
