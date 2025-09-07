import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import {googleAdsService} from '@/lib/api';

const UnitCountOne = () => {
  const [adAccounts, setAdAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [error, setError] = useState('');

  // Fetch ad accounts from API
  const fetchAdAccounts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await googleAdsService.getAdAccounts(100);

      if (response.error === false && response.data) {
        setAdAccounts(response.data);
        // Set first account as selected by default
        if (response.data.length > 0) {
          setSelectedAccount(response.data[0].id);
        }
      } else {
        setError(response.message || 'Failed to fetch ad accounts');
      }
    } catch (error) {
      console.error('Error fetching ad accounts:', error);
      setError('Failed to fetch ad accounts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdAccounts();
  }, []);

  const handleAccountChange = (accountId) => {
    setSelectedAccount(accountId);
  };

  const getSelectedAccountData = () => {
    return adAccounts.find((account) => account.id === selectedAccount);
  };

  const selectedAccountData = getSelectedAccountData();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Ad Accounts Selection Card */}
      <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10"></div>
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Ad Accounts</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{adAccounts.length}</h2>
              <p className="text-sm text-gray-600">Available accounts</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex justify-center items-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Icon icon="material-symbols:account-circle" className="text-white text-2xl" />
            </div>
          </div>

          {/* Ad Accounts Dropdown */}
          <div className="mt-4">
            {loading ? (
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
                <Icon icon="line-md:loading-twotone-loop" className="text-lg text-gray-500 mr-2" />
                <span className="text-sm text-gray-600">Loading accounts...</span>
              </div>
            ) : error ? (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-2">
                  <Icon icon="material-symbols:error-outline" className="text-red-500" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
                <button onClick={fetchAdAccounts} className="mt-2 text-sm text-red-600 hover:text-red-800 underline">
                  Try again
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Ad Account</label>
                <div className="relative">
                  <select
                    value={selectedAccount}
                    onChange={(e) => handleAccountChange(e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 appearance-none">
                    {adAccounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.account_name} - {account.platform.title}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <Icon icon="material-symbols:keyboard-arrow-down" className="text-gray-400 text-xl" />
                  </div>
                </div>

                {/* Selected Account Details */}
                {selectedAccountData && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon icon="material-symbols:info-outline" className="text-blue-500" />
                        <span className="font-medium text-blue-700">Account Details</span>
                      </div>
                      <div className="space-y-1 text-blue-600">
                        <div>
                          <span className="font-medium">Platform:</span> {selectedAccountData.platform.title}
                        </div>
                        <div>
                          <span className="font-medium">Expires:</span> {selectedAccountData.expires_at}
                        </div>
                        <div>
                          <span className="font-medium">Created:</span> {selectedAccountData.created_at}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Campaigns Card */}
      <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-600/10"></div>
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Active Campaigns</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">0</h2>
              <p className="text-sm text-gray-600">Currently running</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex justify-center items-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Icon icon="material-symbols:campaign" className="text-white text-2xl" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-blue-700">🔼 Updated recently</span>
          </div>
        </div>
      </div>

      {/* Total Budget Card */}
      <div className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-600/10"></div>
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Total Budget</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">$0.00</h2>
              <p className="text-sm text-gray-600">Total allocation</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex justify-center items-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Icon icon="material-symbols:attach-money" className="text-white text-2xl" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">🗓️ Updated recently</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitCountOne;
