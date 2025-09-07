import React from 'react';
import {Icon} from '@iconify/react';

// Form Group Component
const FormGroup = ({children, className = ''}) => {
  return <div className={`mb-4 ${className}`}>{children}</div>;
};

// Label Component
const FormLabel = ({htmlFor, children, required = false, className = ''}) => {
  return (
    <label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 ${className}`}>
      {children}
      {required && <span className="text-red-600 dark:text-red-400 ml-1 font-bold">*</span>}
    </label>
  );
};

// Input Component
const FormInput = ({
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error = '',
  className = '',
  ...props
}) => {
  const baseClasses =
    'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400';
  const errorClasses = error ? 'focus:ring-red-600 focus:border-red-600' : '';
  const errorStyle = error ? {borderColor: '#dc2626', borderWidth: '2px'} : {};

  // Ensure value is always a string to prevent controlled/uncontrolled input issues
  const safeValue = value !== undefined && value !== null ? String(value) : '';

  return (
    <div>
      <input
        type={type}
        id={id}
        name={name}
        value={safeValue}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`${baseClasses} ${errorClasses} ${className}`}
        style={errorStyle}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm font-semibold" style={{color: '#dc2626'}}>
          {error}
        </p>
      )}
    </div>
  );
};

// Textarea Component
const FormTextarea = ({
  id,
  name,
  value,
  onChange,
  placeholder = '',
  rows = 3,
  required = false,
  disabled = false,
  error = '',
  className = '',
  ...props
}) => {
  const baseClasses =
    'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed resize-vertical dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400';
  const errorClasses = error ? 'focus:ring-red-600 focus:border-red-600' : '';
  const errorStyle = error ? {borderColor: '#dc2626', borderWidth: '2px'} : {};

  // Ensure value is always a string to prevent controlled/uncontrolled input issues
  const safeValue = value !== undefined && value !== null ? String(value) : '';

  return (
    <div>
      <textarea
        id={id}
        name={name}
        value={safeValue}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        className={`${baseClasses} ${errorClasses} ${className}`}
        style={errorStyle}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm font-semibold" style={{color: '#dc2626'}}>
          {error}
        </p>
      )}
    </div>
  );
};

// Select Component
const FormSelect = ({id, name, value, onChange, children, required = false, disabled = false, error = '', className = '', ...props}) => {
  const baseClasses =
    'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed dark:bg-gray-800 dark:border-gray-600 dark:text-white';
  const errorClasses = error ? 'focus:ring-red-600 focus:border-red-600' : '';
  const errorStyle = error ? {borderColor: '#dc2626', borderWidth: '2px'} : {};

  // Ensure value is always a string to prevent controlled/uncontrolled input issues
  const safeValue = value !== undefined && value !== null ? String(value) : '';

  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={safeValue}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`${baseClasses} ${errorClasses} ${className} appearance-none pr-10`}
        {...props}>
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <Icon icon="material-symbols:keyboard-arrow-down" className="h-4 w-4" />
      </div>
      {error && (
        <p className="mt-1 text-sm font-semibold" style={{color: '#dc2626'}}>
          {error}
        </p>
      )}
    </div>
  );
};

// File Input Component
const FormFileInput = ({
  id,
  name,
  onChange,
  accept = '',
  multiple = false,
  required = false,
  disabled = false,
  error = '',
  className = '',
  preview = null,
  ...props
}) => {
  return (
    <div>
      <div className="flex items-center justify-center w-full">
        <label
          htmlFor={id}
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
          {preview ? (
            <div className="relative w-full h-full">
              <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg">
                <p className="text-white text-sm">Click to change</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Icon icon="material-symbols:cloud-upload" className="w-8 h-8 mb-4 text-gray-500" />
              <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          )}
          <input
            id={id}
            name={name}
            type="file"
            onChange={onChange}
            accept={accept}
            multiple={multiple}
            required={required}
            disabled={disabled}
            className="hidden"
            {...props}
          />
        </label>
      </div>
      {error && (
        <p className="mt-1 text-sm font-semibold" style={{color: '#dc2626'}}>
          {error}
        </p>
      )}
    </div>
  );
};

// Button Component
const FormButton = ({
  type = 'button',
  variant = 'primary',
  size = 'md',
  onClick,
  children,
  disabled = false,
  loading = false,
  icon = null,
  className = '',
  ...props
}) => {
  const baseClasses =
    'inline-flex justify-center items-center border font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500',
    danger: 'border-transparent bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    success: 'border-transparent bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    warning: 'border-transparent bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500',
    outline: 'border-blue-600 bg-transparent text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      {loading && <Icon icon="material-symbols:refresh" className="animate-spin -ml-1 mr-2 h-4 w-4" />}
      {icon && !loading && <Icon icon={icon} className="-ml-1 mr-2 h-4 w-4" />}
      {children}
    </button>
  );
};

export {FormGroup, FormLabel, FormInput, FormTextarea, FormSelect, FormFileInput, FormButton};
