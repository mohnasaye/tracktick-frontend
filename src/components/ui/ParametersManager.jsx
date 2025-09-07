'use client';
import React from 'react';
import {Icon} from '@iconify/react';
import {FormInput} from '../TailwindForm';

const ParametersManager = ({
  parameters = [],
  onParametersChange,
  errors = {},
  onParameterChange,
  onAddParameter,
  onRemoveParameter,
  showInToken = false,
  className = '',
  allowAddRemove = true,
}) => {
  const handleParameterChange = (index, field, value) => {
    if (onParameterChange) {
      onParameterChange(index, field, value);
    }
  };

  const handleAddParameter = () => {
    if (onAddParameter) {
      onAddParameter();
    }
  };

  const handleRemoveParameter = (index) => {
    if (onRemoveParameter) {
      onRemoveParameter(index);
    }
  };

  const getColumnSpan = () => {
    if (showInToken) {
      if (allowAddRemove) {
        return 'col-span-2'; // 4 columns: name, parameter, token, in_token, actions
      } else {
        return 'col-span-3'; // 4 columns: name, parameter, token, in_token (no actions)
      }
    } else {
      if (allowAddRemove) {
        return 'col-span-3'; // 3 columns: name, parameter, token, actions
      } else {
        return 'col-span-4'; // 3 columns: name, parameter, token (no actions)
      }
    }
  };

  return (
    <div className={`border-t pt-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-medium text-gray-900 dark:text-white">
          Parameters <span className="text-red-500">*</span>
        </h4>
        {allowAddRemove && (
          <button
            type="button"
            onClick={handleAddParameter}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            <Icon icon="solar:add-circle-bold" className="mr-2 h-4 w-4" />
            Add Parameter
          </button>
        )}
      </div>

      {/* Parameters Error Message */}
      {errors.parameters && (
        <div className="bg-red-100 dark:bg-red-900/30 border-2 border-red-500 dark:border-red-400 rounded-md p-3 mb-4">
          <div className="flex">
            <Icon icon="solar:danger-circle-bold" className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5" />
            <div className="ml-2">
              <p className="text-sm text-red-800 dark:text-red-200 font-medium">{errors.parameters}</p>
            </div>
          </div>
        </div>
      )}

      {/* Parameters Table Header */}
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-t-lg p-3">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className={getColumnSpan()}>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</span>
          </div>
          <div className={getColumnSpan()}>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Parameter</span>
          </div>
          <div className={getColumnSpan()}>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Token</span>
          </div>
          {showInToken && (
            <div className="col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">In Token</span>
            </div>
          )}
          {allowAddRemove && (
            <div className="col-span-3 text-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Actions</span>
            </div>
          )}
        </div>
      </div>

      {/* Parameters List */}
      <div className="space-y-2 border-l border-r border-b border-gray-200 dark:border-gray-700 rounded-b-lg">
        {parameters.map((param, index) => (
          <div key={index} className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Parameter Name */}
              <div className={getColumnSpan()}>
                <div className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded text-sm text-gray-700 dark:text-gray-300">
                  {param.name}
                </div>
              </div>

              {/* Parameter Field */}
              <div className={getColumnSpan()}>
                <FormInput
                  id={`param_parameter_${index}`}
                  type="text"
                  value={param.parameter}
                  onChange={(e) => handleParameterChange(index, 'parameter', e.target.value)}
                  placeholder="Enter parameter value"
                  error={errors[`parameters_${index}_parameter`]}
                  required
                  className="text-sm"
                />
              </div>

              {/* Parameter Token */}
              <div className={getColumnSpan()}>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm font-mono">{'{'}</span>
                  <FormInput
                    id={`param_token_${index}`}
                    type="text"
                    value={param.token.replace(/^\{|\}$/g, '')}
                    onChange={(e) => {
                      const value = e.target.value;
                      handleParameterChange(index, 'token', `{${value}}`);
                    }}
                    placeholder="Enter token value"
                    error={errors[`parameters_${index}_token`]}
                    required
                    className="text-sm pl-8 pr-8"
                  />
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm font-mono">{'}'}</span>
                </div>
              </div>

              {/* In Token (readonly) */}
              {showInToken && (
                <div className="col-span-2">
                  <div className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded text-sm text-gray-700 dark:text-gray-300">
                    {param.in_token || '{cid}'}
                  </div>
                </div>
              )}

              {/* Actions */}
              {allowAddRemove && (
                <div className="col-span-3 flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleRemoveParameter(index)}
                    disabled={parameters.length === 1}
                    className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
                      parameters.length === 1
                        ? 'text-gray-400 dark:text-gray-500 cursor-not-allowed bg-gray-100 dark:bg-gray-700'
                        : 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20'
                    }`}>
                    <Icon icon="material-symbols:delete" className="h-4 w-4 mr-1" />
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParametersManager;
