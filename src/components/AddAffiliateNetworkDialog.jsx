'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormInput, FormTextarea, FormSelect} from './TailwindForm';
import ParametersManager from './ui/ParametersManager';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const AddAffiliateNetworkDialog = ({isOpen, onClose, onSuccess, mode = 'add', affiliateNetworkData = null}) => {
  const [formData, setFormData] = useState({
    name: '',
    currency: 'usd',
    notes: '',
    parameters: [
      {
        name: 'Payout',
        parameter: '',
        token: '{Payout}',
        in_token: '{Payout}',
      },
      {
        name: 'click_id',
        parameter: '',
        token: '{click_id}',
        in_token: '{click_id}',
      },
      {
        name: 'transaction_id',
        parameter: '',
        token: '{transaction_id}',
        in_token: '{transaction_id}',
      },
      {
        name: 'eventType',
        parameter: '',
        token: '{eventType}',
        in_token: '{eventType}',
      },
    ],
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Populate form data when editing
  useEffect(() => {
    if (affiliateNetworkData && mode === 'edit' && isOpen) {
      setFormData({
        name: affiliateNetworkData.name || '',
        currency: affiliateNetworkData.currency || 'usd',
        notes: affiliateNetworkData.notes || '',
        parameters:
          affiliateNetworkData.parameters && affiliateNetworkData.parameters.length > 0
            ? affiliateNetworkData.parameters.map((param) => ({
                name: param.name || '',
                parameter: param.parameter || '',
                token: param.token || '',
                in_token: param.in_token || `{${param.name || 'parameter'}}`,
              }))
            : [
                {
                  name: 'Payout',
                  parameter: '',
                  token: '{Payout}',
                  in_token: '{Payout}',
                },
                {
                  name: 'click_id',
                  parameter: '',
                  token: '{click_id}',
                  in_token: '{click_id}',
                },
                {
                  name: 'transaction_id',
                  parameter: '',
                  token: '{transaction_id}',
                  in_token: '{transaction_id}',
                },
                {
                  name: 'eventType',
                  parameter: '',
                  token: '{eventType}',
                  in_token: '{eventType}',
                },
              ],
      });
      setErrors({});
    }
  }, [affiliateNetworkData, mode, isOpen]);

  // Reset form when switching between add/edit modes
  useEffect(() => {
    if (isOpen && mode === 'add') {
      setFormData({
        name: '',
        currency: 'usd',
        notes: '',
        parameters: [
          {
            name: 'Payout',
            parameter: '',
            token: '',
            in_token: '{Payout}',
          },
          {
            name: 'click_id',
            parameter: '',
            token: '',
            in_token: '{click_id}',
          },
          {
            name: 'transaction_id',
            parameter: '',
            token: '',
            in_token: '{transaction_id}',
          },
          {
            name: 'eventType',
            parameter: '',
            token: '',
            in_token: '{eventType}',
          },
        ],
      });
      setErrors({});
    }
  }, [isOpen, mode]);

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

  // Add new parameter
  const addParameter = () => {
    setFormData((prev) => ({
      ...prev,
      parameters: [
        ...prev.parameters,
        {
          name: '',
          parameter: '',
          token: '',
          in_token: '',
        },
      ],
    }));
  };

  // Remove parameter
  const removeParameter = (index) => {
    if (formData.parameters.length > 1) {
      setFormData((prev) => ({
        ...prev,
        parameters: prev.parameters.filter((_, i) => i !== index),
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Validate name (required)
    if (!formData.name.trim()) {
      newErrors.name = 'Affiliate network name is required';
    }

    // Validate currency (required)
    if (!formData.currency) {
      newErrors.currency = 'Currency is required';
    }

    // Validate parameters (required)
    if (!formData.parameters || formData.parameters.length === 0) {
      newErrors.parameters = 'At least one parameter is required';
    } else {
      formData.parameters.forEach((param, index) => {
        if (!param.name?.toString().trim()) {
          newErrors[`parameters_${index}_name`] = 'Parameter name is required';
        }
        if (!param.parameter?.toString().trim()) {
          newErrors[`parameters_${index}_parameter`] = 'Parameter field is required';
        }
        if (!param.token?.toString().trim()) {
          newErrors[`parameters_${index}_token`] = 'Parameter token is required';
        }
        // in_token is a constant value, so we don't need to validate it
        // if (!param.in_token?.toString().trim()) {
        //   newErrors[`parameters_${index}_in_token`] = 'Parameter in_token is required';
        // }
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
      currency: formData.currency,
      notes: formData.notes.trim() || null,
      parameters: formData.parameters.map((param) => ({
        name: param.name?.toString().trim(),
        parameter: param.parameter?.toString().trim(),
        token: param.token?.toString().trim(),
        in_token: param.in_token || null,
      })),
    };

    try {
      let response;

      if (mode === 'edit' && affiliateNetworkData) {
        // Update existing affiliate network
        response = await apiClient.post(`/affiliate_networks/${affiliateNetworkData.id}/edit`, payload, {
          baseURL: API_BASES.USER_V1,
        });
      } else {
        // Create new affiliate network
        response = await apiClient.post('/affiliate_networks/add', payload, {
          baseURL: API_BASES.USER_V1,
        });
      }

      if (response.data && !response.data.error) {
        // Reset form only for add mode
        if (mode === 'add') {
          setFormData({
            name: '',
            currency: 'usd',
            notes: '',
            parameters: [
              {
                name: 'Payout',
                parameter: '',
                token: '',
                in_token: '{Payout}',
              },
              {
                name: 'click_id',
                parameter: '',
                token: '',
                in_token: '{click_id}',
              },
              {
                name: 'transaction_id',
                parameter: '',
                token: '',
                in_token: '{transaction_id}',
              },
              {
                name: 'eventType',
                parameter: '',
                token: '',
                in_token: '{eventType}',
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
        const errorMessage = mode === 'edit' ? 'Failed to update affiliate network' : 'Failed to create affiliate network';
        setErrors({submit: response.data?.message || errorMessage});
      }
    } catch (error) {
      console.error(`Error ${mode === 'edit' ? 'updating' : 'creating'} affiliate network:`, error);
      const errorMessage = mode === 'edit' ? 'Failed to update affiliate network' : 'An unexpected error occurred';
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
        currency: 'usd',
        notes: '',
        parameters: [
          {
            name: 'Payout',
            parameter: '',
            token: '',
            in_token: '{Payout}',
          },
          {
            name: 'click_id',
            parameter: '',
            token: '',
            in_token: '{click_id}',
          },
          {
            name: 'transaction_id',
            parameter: '',
            token: '',
            in_token: '{transaction_id}',
          },
          {
            name: 'eventType',
            parameter: '',
            token: '',
            in_token: '{eventType}',
          },
        ],
      });
      setErrors({});
    }
    onClose();
  };

  // Check if form is valid for button state
  const isFormValid = () => {
    if (!formData.name.trim()) return false;
    if (!formData.currency) return false;

    // Check all parameters
    for (const param of formData.parameters) {
      if (!param.name.trim() || !param.parameter.trim() || !param.token.trim() || !param.in_token?.trim()) {
        return false;
      }
    }

    return true;
  };

  const modalFooter = (
    <div className="flex gap-3">
      <ModalButton variant="secondary" onClick={handleCancel} disabled={loading}>
        Cancel
      </ModalButton>
      <ModalButton variant="primary" onClick={handleSubmit}>
        {loading ? (
          <>
            <Icon icon="eos-icons:loading" className="mr-2" />
            {mode === 'edit' ? 'Updating...' : 'Creating...'}
          </>
        ) : (
          <>
            <Icon icon={mode === 'edit' ? 'material-symbols:edit' : 'solar:add-circle-bold'} className="mr-2" />
            {mode === 'edit' ? 'Update Network' : 'Create Network'}
          </>
        )}
      </ModalButton>
    </div>
  );

  return (
    <TailwindModal
      isOpen={isOpen}
      onClose={handleCancel}
      title={mode === 'edit' ? 'Edit Affiliate Network' : 'Add New Affiliate Network'}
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
          {/* Network Name */}
          <FormGroup className="md:col-span-2">
            <FormLabel htmlFor="name" required>
              Network Name
            </FormLabel>
            <FormInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter affiliate network name"
              error={errors.name}
              required
            />
            {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
          </FormGroup>

          {/* Currency */}
          <FormGroup>
            <FormLabel htmlFor="currency" required>
              Currency
            </FormLabel>
            <FormSelect
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleInputChange}
              error={errors.currency}
              required
              disabled>
              <option value="usd">USD - US Dollar</option>
            </FormSelect>
            {errors.currency && <div className="text-red-600 text-sm mt-1">{errors.currency}</div>}
          </FormGroup>

          {/* Notes */}
          <FormGroup className="md:col-span-2">
            <FormLabel htmlFor="notes">Notes (Optional)</FormLabel>
            <FormTextarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Enter any additional notes about this network"
              rows={3}
              error={errors.notes}
            />
            {errors.notes && <div className="text-red-600 text-sm mt-1">{errors.notes}</div>}
          </FormGroup>
        </div>

        {/* Parameters Section */}
        <ParametersManager
          parameters={formData.parameters}
          errors={errors}
          onParameterChange={handleParameterChange}
          onAddParameter={addParameter}
          onRemoveParameter={removeParameter}
          showInToken={true}
          allowAddRemove={false}
        />
      </form>
    </TailwindModal>
  );
};

export default AddAffiliateNetworkDialog;
