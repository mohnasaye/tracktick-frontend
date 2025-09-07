import { Icon } from '@iconify/react/dist/iconify.js';

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <div className="text-center">
        <Icon icon="eos-icons:loading" className="text-6xl text-primary-600 animate-spin mb-3" />
        <p className="text-secondary-light mb-0">{message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
