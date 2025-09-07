import { Icon } from '@iconify/react/dist/iconify.js';

const ErrorAlert = ({ message, onClose, className = "" }) => {
  if (!message) return null;

  return (
    <div className={`alert alert-danger d-flex align-items-center justify-content-between ${className}`} role="alert">
      <div className="d-flex align-items-center gap-2">
        <Icon icon="ri:error-warning-line" className="text-lg" />
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          className="btn-close btn-sm"
          onClick={onClose}
        >
          <Icon icon="ri:close-line" />
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
