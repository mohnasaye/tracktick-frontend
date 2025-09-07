'use client';
import { Icon } from '@iconify/react/dist/iconify.js';

const WalletBalance = ({ 
  balance, 
  summary, 
  onAddMoney, 
  onRefresh, 
  loading 
}) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="card h-100 radius-12">
      <div className="card-header border-bottom bg-base py-16 px-24 d-flex align-items-center justify-content-between">
        <h6 className="text-lg mb-0">Wallet Balance</h6>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="btn btn-sm btn-outline-primary d-flex align-items-center gap-2"
        >
          <Icon 
            icon={loading ? "eos-icons:loading" : "ri:refresh-line"} 
            className={loading ? "animate-spin" : ""} 
          />
          Refresh
        </button>
      </div>

      <div className="card-body p-24">
        {/* Main Balance */}
        <div className="text-center mb-32">
          <h2 className="text-4xl font-bold text-primary-600 mb-8">
            {formatCurrency(balance)}
          </h2>
          <p className="text-secondary-light mb-0">Available Balance</p>
        </div>

        {/* Add Money Button */}
        <button
          onClick={onAddMoney}
          className="btn bg-primary-600 text-white w-100 py-12 radius-12 mb-24 d-flex align-items-center justify-content-center gap-2"
        >
          <Icon icon="ri:add-line" className="text-lg" />
          Add Money
        </button>

        {/* Summary Stats */}
        <div className="border-top pt-20">
          <h6 className="text-md mb-16">Transaction Summary</h6>
          
          <div className="d-flex justify-content-between align-items-center mb-12">
            <span className="text-secondary-light">Total Credit:</span>
            <span className="text-success-600 fw-semibold">
              {formatCurrency(summary.totalCredit)}
            </span>
          </div>
          
          <div className="d-flex justify-content-between align-items-center mb-12">
            <span className="text-secondary-light">Total Debit:</span>
            <span className="text-danger-600 fw-semibold">
              {formatCurrency(summary.totalDebit)}
            </span>
          </div>
          
          <div className="d-flex justify-content-between align-items-center mb-12">
            <span className="text-secondary-light">Transactions:</span>
            <span className="text-neutral-600 fw-semibold">
              {summary.transactionCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletBalance;
