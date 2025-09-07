'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormInput, FormTextarea} from './TailwindForm';
import ParametersManager from './ui/ParametersManager';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const AddTrafficSourceDialog = ({isOpen, onClose, onSuccess, mode = 'add', trafficSourceData = null}) => {
  const [formData, setFormData] = useState({
    name: '',
    platform_id: '',
    tracking_url_template: '',
    tokens: '',
    postback_url_template: '',
    is_api_based: false,
    parameters: [
      {
        name: 'campaignid',
        parameter: 'campaignid',
        token: '{campaignid}',
      },
      {
        name: 'click_id',
        parameter: 'token',
        token: '{token}',
      },
    ],
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [platforms, setPlatforms] = useState([]);
  const [platformsLoading, setPlatformsLoading] = useState(false);

  // Fetch platforms when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchPlatforms();
    }
  }, [isOpen]);

  // Populate form data when editing
  useEffect(() => {
    if (trafficSourceData && mode === 'edit' && isOpen) {
      setFormData({
        name: trafficSourceData.name || '',
        platform_id: trafficSourceData.platform_id || '',
        tracking_url_template: trafficSourceData.tracking_url_template || '',
        tokens: trafficSourceData.tokens || '',
        postback_url_template: trafficSourceData.postback_url_template || '',
        is_api_based: trafficSourceData.is_api_based || '',
        parameters:
          trafficSourceData.parameters && trafficSourceData.parameters.length > 0
            ? trafficSourceData.parameters.map((param) => ({
                name: param.name || '',
                parameter: param.parameter || '',
                token: param.token || '',
              }))
            : [
                {
                  name: 'campaignid',
                  parameter: 'campaignid',
                  token: '{campaignid}',
                },
                {
                  name: 'click_id',
                  parameter: 'token',
                  token: '{token}',
                },
              ],
      });
      setErrors({});
    }
  }, [trafficSourceData, mode, isOpen]);

  // Reset form when switching between add/edit modes
  useEffect(() => {
    if (isOpen && mode === 'add') {
      setFormData({
        name: '',
        platform_id: '',
        tracking_url_template: '',
        tokens: '',
        postback_url_template: '',
        is_api_based: '',
        parameters: [
          {
            name: 'campaignid',
            parameter: 'campaignid',
            token: '{campaignid}',
          },
          {
            name: 'click_id',
            parameter: 'token',
            token: '{token}',
          },
        ],
      });
      setErrors({});
    }
  }, [isOpen, mode]);

  // Fetch platforms from API
  const fetchPlatforms = async () => {
    setPlatformsLoading(true);
    try {
      const response = await apiClient.get('/platforms?limit=100', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error && response.data.data) {
        setPlatforms(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching platforms:', error);
    } finally {
      setPlatformsLoading(false);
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

  // Handle parameter changes
  const handleParameterChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      parameters: prev.parameters.map((param, i) => (i === index ? {...param, [field]: value} : param)),
    }));

    // Clear parameter errors
    if (errors[`parameters_${index}_${field}`]) {
      setErrors((prev) => ({
        ...prev,
        [`parameters_${index}_${field}`]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Validate name (required)
    if (!formData.name.trim()) {
      newErrors.name = 'Traffic source name is required';
    }

    // Validate platform (required)
    if (!formData.platform_id) {
      newErrors.platform_id = 'Platform is required';
    }

    // Validate parameters (required)
    if (!formData.parameters || formData.parameters.length === 0) {
      newErrors.parameters = 'At least one parameter is required';
    } else {
      formData.parameters.forEach((param, index) => {
        if (!param.name.trim()) {
          newErrors[`parameters_${index}_name`] = 'Parameter name is required';
        }
        if (!param.parameter.trim()) {
          newErrors[`parameters_${index}_parameter`] = 'Parameter field is required';
        }
        if (!param.token.trim()) {
          newErrors[`parameters_${index}_token`] = 'Parameter token is required';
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

    const payload = {
      name: formData.name.trim(),
      platform_id: formData.platform_id,
      tracking_url_template: formData.tracking_url_template.trim() || null,
      tokens: formData.tokens.trim() || null,
      postback_url_template: formData.postback_url_template.trim() || null,
      is_api_based: formData.is_api_based.trim() || null,
      parameters: formData.parameters.map((param) => ({
        name: param.name.trim(),
        parameter: param.parameter.trim(),
        token: param.token.trim(),
      })),
    };

    try {
      let response;

      if (mode === 'edit' && trafficSourceData) {
        // Update existing traffic source
        response = await apiClient.post(`/trafficSources/${trafficSourceData.id}/edit`, payload, {
          baseURL: API_BASES.USER_V1,
        });
      } else {
        // Create new traffic source
        response = await apiClient.post('/trafficSources/add', payload, {
          baseURL: API_BASES.USER_V1,
        });
      }

      if (response.data && !response.data.error) {
        // Reset form only for add mode
        if (mode === 'add') {
          setFormData({
            name: '',
            platform_id: '',
            tracking_url_template: '',
            tokens: '',
            postback_url_template: '',
            is_api_based: '',
            parameters: [
              {
                name: 'campaignid',
                parameter: 'campaignid',
                token: '{campaignid}',
              },
              {
                name: 'click_id',
                parameter: 'token',
                token: '{token}',
              },
            ],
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
        const errorMessage = mode === 'edit' ? 'Failed to update traffic source' : 'Failed to create traffic source';
        setErrors({submit: response.data?.message || errorMessage});
      }
    } catch (error) {
      console.error(`Error ${mode === 'edit' ? 'updating' : 'creating'} traffic source:`, error);
      const errorMessage = mode === 'edit' ? 'Failed to update traffic source' : 'An unexpected error occurred';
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
        platform_id: '',
        tracking_url_template: '',
        tokens: '',
        postback_url_template: '',
        is_api_based: '',
        parameters: [
          {
            name: 'campaignid',
            parameter: 'campaignid',
            token: '{campaignid}',
          },
          {
            name: 'click_id',
            parameter: 'token',
            token: '{token}',
          },
        ],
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
            {mode === 'edit' ? 'Update Traffic Source' : 'Create Traffic Source'}
          </>
        )}
      </ModalButton>
    </div>
  );

  return (
    <TailwindModal
      isOpen={isOpen}
      onClose={handleCancel}
      title={mode === 'edit' ? 'Edit Traffic Source' : 'Add New Traffic Source'}
      size="xl"
      footer={modalFooter}>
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
          {/* Traffic Source Name */}
          <FormGroup className="md:col-span-2">
            <FormLabel htmlFor="name" required>
              Traffic Source Name
            </FormLabel>
            <FormInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter traffic source name"
              error={errors.name}
              required
            />
          </FormGroup>

          {/* Platform Selection */}
          <FormGroup className="md:col-span-2">
            <FormLabel htmlFor="platform_id" required>
              Platform
            </FormLabel>
            <select
              id="platform_id"
              name="platform_id"
              value={formData.platform_id}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white ${
                errors.platform_id
                  ? 'border-red-500 dark:border-red-400 focus:ring-red-500 focus:border-red-500'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
              required>
              <option value="">Select a platform</option>
              {platformsLoading ? (
                <option value="" disabled>
                  Loading platforms...
                </option>
              ) : (
                platforms.map((platform) => (
                  <option key={platform.id} value={platform.id}>
                    {platform.title}
                  </option>
                ))
              )}
            </select>
            {errors.platform_id && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.platform_id}</p>}
          </FormGroup>

          {/* Tracking URL Template */}
          {/* <FormGroup>
            <FormLabel htmlFor="tracking_url_template">Tracking URL Template</FormLabel>
            <FormInput
              id="tracking_url_template"
              name="tracking_url_template"
              type="url"
              value={formData.tracking_url_template}
              onChange={handleInputChange}
              placeholder="https://example.com/track?cid={cid}"
              error={errors.tracking_url_template}
            />
          </FormGroup> */}

          {/* Postback URL Template */}
          {/* <FormGroup>
            <FormLabel htmlFor="postback_url_template">Postback URL Template</FormLabel>
            <FormInput
              id="postback_url_template"
              name="postback_url_template"
              type="url"
              value={formData.postback_url_template}
              onChange={handleInputChange}
              placeholder="https://example.com/postback?cid={cid}"
              error={errors.postback_url_template}
            />
          </FormGroup> */}

          {/* Tokens */}
          {/* <FormGroup>
            <FormLabel htmlFor="tokens">Tokens</FormLabel>
            <FormTextarea
              id="tokens"
              name="tokens"
              value={formData.tokens}
              onChange={handleInputChange}
              placeholder="Enter tokens (comma separated)"
              rows={1}
              error={errors.tokens}
            />
          </FormGroup> */}

          {/* API Based Toggle */}
          {/* <FormGroup>
            <FormLabel htmlFor="is_api_based">API Based Traffic Source</FormLabel>
            <FormInput
              id="is_api_based"
              name="is_api_based"
              type="text"
              value={formData.is_api_based}
              onChange={handleInputChange}
              placeholder="Enter API based value"
            />
          </FormGroup> */}
        </div>

        {/* Parameters Section */}
        <ParametersManager
          parameters={formData.parameters}
          errors={errors}
          onParameterChange={handleParameterChange}
          showInToken={false}
          allowAddRemove={false}
        />
      </form>
    </TailwindModal>
  );
};

export default AddTrafficSourceDialog;
