import { Icon } from '@iconify/react/dist/iconify.js';
import { useEffect, useState } from 'react';

const Toast = ({ type = 'info', message, onClose, duration = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for animation to complete
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getToastStyles = () => {
    const baseStyles =
      'p-4 rounded-lg shadow-lg max-w-md w-full transform transition-all duration-300 ease-in-out';

    if (!isVisible) {
      return `${baseStyles} translate-x-full opacity-0`;
    }

    switch (type) {
      case 'success':
        return `${baseStyles} bg-success-50 border border-success-200 text-success-800`;
      case 'error':
        return `${baseStyles} bg-danger-50 border border-danger-200 text-danger-800`;
      case 'warning':
        return `${baseStyles} bg-warning-50 border border-warning-200 text-warning-800`;
      default:
        return `${baseStyles} bg-info-50 border border-info-200 text-info-800`;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return 'material-symbols:check-circle';
      case 'error':
        return 'material-symbols:error';
      case 'warning':
        return 'material-symbols:warning';
      default:
        return 'material-symbols:info';
    }
  };

  return (
    <div className={getToastStyles()}>
      <div className="flex items-center">
        <Icon icon={getIcon()} className="text-xl mr-3 flex-shrink-0" />
        <p className="text-sm font-medium flex-1 mb-0">{message}</p>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="ml-3 text-gray-400 hover:text-gray-600 flex items-center"
        >
          <Icon icon="material-symbols:close" className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
