'use client';
import { Icon } from '@iconify/react/dist/iconify.js';
import { useState } from 'react';

const AddMoneyForm = ({ onSubmit, onCancel, loading }) => {
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const numAmount = parseFloat(amount);

    if (!amount.trim()) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(numAmount)) {
      newErrors.amount = 'Please enter a valid number';
    } else if (numAmount <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    } else if (numAmount > 10000) {
      newErrors.amount = 'Amount cannot exceed $10,000';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit(parseFloat(amount));
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
      if (errors.amount) {
        setErrors(prev => ({ ...prev, amount: '' }));
      }
    }
  };

  const quickAmounts = [10, 25, 50, 100, 250, 500];

  const handleQuickAmount = (quickAmount) => {
    setAmount(quickAmount.toString());
    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: '' }));
    }
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content radius-16">
          <div className="modal-header border-bottom py-16 px-24">
            <h5 className="modal-title">Add Money to Wallet</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onCancel}
              disabled={loading}
            >
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body p-24">
              <div className="mb-20">
                <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                  Amount (USD)
                </label>
                <div className="position-relative">
                  <span className="position-absolute start-0 top-50 translate-middle-y ps-16 text-secondary-light">
                    $
                  </span>
                  <input
                    type="text"
                    className={`form-control radius-8 ps-32 ${errors.amount ? 'border-danger' : ''}`}
                    placeholder="0.00"
                    value={amount}
                    onChange={handleAmountChange}
                    disabled={loading}
                  />
                </div>
                {errors.amount && (
                  <div className="text-danger text-sm mt-1">
                    {errors.amount}
                  </div>
                )}
              </div>

              {/* Quick Amount Buttons */}
              <div className="mb-20">
                <label className="form-label fw-semibold text-primary-light text-sm mb-8">
                  Quick Select
                </label>
                <div className="d-flex flex-wrap gap-2">
                  {quickAmounts.map((quickAmount) => (
                    <button
                      key={quickAmount}
                      type="button"
                      className={`btn btn-sm ${amount === quickAmount.toString() ? 'btn-primary' : 'btn-outline-primary'} radius-8`}
                      onClick={() => handleQuickAmount(quickAmount)}
                      disabled={loading}
                    >
                      ${quickAmount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Information */}
              <div className="bg-primary-50 p-16 radius-8 mb-20">
                <div className="d-flex align-items-start gap-3">
                  <Icon icon="ri:information-line" className="text-primary-600 mt-1" />
                  <div>
                    <h6 className="text-sm fw-semibold mb-1">Payment Information</h6>
                    <ul className="text-sm text-secondary-light mb-0 ps-3">
                      <li>You will be redirected to a secure payment gateway</li>
                      <li>Funds will be added to your wallet after successful payment</li>
                      <li>Transaction fees may apply depending on payment method</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer border-top py-16 px-24 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary radius-8"
                onClick={onCancel}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary radius-8 d-flex align-items-center gap-2"
                disabled={loading || !amount}
              >
                {loading ? (
                  <>
                    <Icon icon="eos-icons:loading" className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Icon icon="ri:secure-payment-line" />
                    Proceed to Payment
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMoneyForm;
