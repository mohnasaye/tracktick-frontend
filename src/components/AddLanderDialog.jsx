'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {TailwindModal, ModalButton} from './TailwindModal';
import {FormGroup, FormLabel, FormInput, FormTextarea, FormSelect} from './TailwindForm';
import apiClient from '@/lib/api/client';
import {API_BASES} from '@/lib/api/config';

const AddLanderDialog = ({isOpen, onClose, onSuccess, mode = 'add', landerData = null}) => {
  const [formData, setFormData] = useState({
    name: '',
    country_id: '',
    url: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [countriesLoading, setCountriesLoading] = useState(false);

  // Fetch countries from API
  const fetchCountries = async () => {
    try {
      setCountriesLoading(true);
      const response = await apiClient.get('/country?limit=200', {
        baseURL: API_BASES.USER_V1,
      });

      if (response.data && !response.data.error) {
        setCountries(response.data.data || []);
      }
    } catch (error) {
      console.log('Error fetching countries:', error);
      // Fallback to empty array if API fails
      setCountries([]);
    } finally {
      setCountriesLoading(false);
    }
  };

  // Populate form data when editing
  useEffect(() => {
    if (landerData && mode === 'edit' && isOpen) {
      setFormData({
        name: landerData.name || '',
        country_id: landerData.country_id || '',
        url: landerData.url || '',
        notes: landerData.notes || '',
      });
      setErrors({});
    }
  }, [landerData, mode, isOpen]);

  // Reset form when switching between add/edit modes
  useEffect(() => {
    if (isOpen && mode === 'add') {
      setFormData({
        name: '',
        country_id: '',
        url: '',
        notes: '',
      });
      setErrors({});
    }
  }, [isOpen, mode]);

  // Fetch countries when component mounts or dialog opens
  useEffect(() => {
    if (isOpen && countries.length === 0) {
      fetchCountries();
    }
  }, [isOpen]);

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

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.name.trim()) {
      newErrors.name = 'Lander name is required';
    }

    if (!formData.country_id.trim()) {
      newErrors.country_id = 'Country is required';
    }

    if (!formData.url.trim()) {
      newErrors.url = 'URL is required';
    } else {
      // Basic URL validation
      try {
        new URL(formData.url);
      } catch {
        newErrors.url = 'Please enter a valid URL';
      }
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

    try {
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        country_id: formData.country_id.trim(),
        url: formData.url.trim(),
        notes: formData.notes.trim() || null,
      };

      let response;
      if (mode === 'edit') {
        // Update existing lander
        response = await apiClient.post(`/landers/${landerData.id}/edit`, payload, {
          baseURL: API_BASES.USER_V1,
        });
      } else {
        // Create new lander
        response = await apiClient.post('/landers/add', payload, {
          baseURL: API_BASES.USER_V1,
        });
      }

      if (response.data && !response.data.error) {
        // Success
        onSuccess();
        onClose();
      } else {
        // API returned an error
        const errorMessage = response.data?.message || 'An error occurred';
        setErrors({submit: errorMessage});
      }
    } catch (error) {
      console.error('Error saving lander:', error);

      // Handle different types of errors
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
        setErrors({submit: 'An error occurred while saving the lander'});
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

  return (
    <TailwindModal isOpen={isOpen} onClose={handleCancel} title={mode === 'edit' ? 'Edit Lander' : 'Add New Lander'} size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <FormGroup>
          <FormLabel htmlFor="name" required>
            Lander Name
          </FormLabel>
          <FormInput
            id="name"
            name="name"
            type="text"
            placeholder="Enter lander name"
            value={formData.name}
            onChange={handleInputChange}
            error={errors.name}
            disabled={loading}
          />
        </FormGroup>

        {/* Country Field */}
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
            disabled={loading || countriesLoading}>
            <option value="">Select a country</option>
            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.english_name} ({country.iso})
              </option>
            ))}
          </FormSelect>
          {countriesLoading && <div className="text-sm text-gray-500 mt-1">Loading countries...</div>}
        </FormGroup>

        {/* URL Field */}
        <FormGroup>
          <FormLabel htmlFor="url" required>
            URL
          </FormLabel>
          <FormInput
            id="url"
            name="url"
            type="url"
            placeholder="https://example.com"
            value={formData.url}
            onChange={handleInputChange}
            error={errors.url}
            disabled={loading}
          />
        </FormGroup>

        {/* Notes Field */}
        <FormGroup>
          <FormLabel htmlFor="notes">Notes (Optional)</FormLabel>
          <FormTextarea
            id="notes"
            name="notes"
            placeholder="Enter any additional notes..."
            value={formData.notes}
            onChange={handleInputChange}
            error={errors.notes}
            disabled={loading}
            rows={3}
          />
        </FormGroup>

        {/* Submit Error */}
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center">
              <Icon icon="material-symbols:error" className="text-red-500 mr-2" />
              <span className="text-red-700 text-sm">{errors.submit}</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <ModalButton type="button" variant="secondary" onClick={handleCancel} disabled={loading}>
            Cancel
          </ModalButton>
          <ModalButton type="submit" variant="primary" loading={loading} disabled={loading}>
            {mode === 'edit' ? 'Update Lander' : 'Add Lander'}
          </ModalButton>
        </div>
      </form>
    </TailwindModal>
  );
};

export default AddLanderDialog;
