'use client';
import {useState} from 'react';
import {useWallet} from '@/hooks/useWallet';
import WalletBalance from '@/components/wallet/WalletBalance';
import WalletHistory from '@/components/wallet/WalletHistory';
import AddMoneyForm from '@/components/wallet/AddMoneyForm';
import LoadingSpinner from '@/components/wallet/LoadingSpinner';
import ErrorAlert from '@/components/wallet/ErrorAlert';
import Breadcrumb from '@/components/Breadcrumb';
import MasterLayout from '@/masterLayout/MasterLayout';
import {withAuth} from '@/components/withAuth';

const WalletPage = () => {
  const {
    wallets,
    totalBalance,
    walletsSummary,
    loading,
    checkoutLoading,
    error,
    addToWallet,
    refreshWallets,
    clearError,
    isAuthenticated,
  } = useWallet();

  const [showAddMoney, setShowAddMoney] = useState(false);

  if (loading) {
    return (
      <MasterLayout>
        <LoadingSpinner message="Loading your wallet..." />
      </MasterLayout>
    );
  }

  return (
    <MasterLayout>
      {/* Breadcrumb */}
      <Breadcrumb title="My Wallet" />

      <div className="theme-component container-fluid px-24 py-6">
        <div className="mb-20">
          <h2 className="text-2xl font-bold mb-2">My Wallet</h2>
          <p className="text-secondary-light">
            Manage your wallet balance and transactions
          </p>
        </div>

        {error && (
          <ErrorAlert message={error} onClose={clearError} className="mb-24" />
        )}

        <div className="row gy-4">
          {/* Wallet Balance Section */}
          <div className="col-lg-4">
            <WalletBalance
              balance={totalBalance}
              summary={walletsSummary}
              onAddMoney={() => setShowAddMoney(true)}
              onRefresh={refreshWallets}
              loading={loading}
            />
          </div>

          {/* Wallet History Section */}
          <div className="col-lg-8">
            <WalletHistory
              wallets={wallets}
              loading={loading}
              onRefresh={refreshWallets}
            />
          </div>
        </div>

        {/* Add Money Modal */}
        {showAddMoney && (
          <AddMoneyForm
            onSubmit={addToWallet}
            onCancel={() => setShowAddMoney(false)}
            loading={checkoutLoading}
          />
        )}
      </div>
    </MasterLayout>
  );
};

export default withAuth(WalletPage);
