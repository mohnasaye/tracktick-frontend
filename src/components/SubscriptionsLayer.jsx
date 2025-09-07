'use client';
import React, { useState, useEffect } from 'react';
import { subscriptionsService, plansService } from '@/lib/api';
import { Icon } from '@iconify/react/dist/iconify.js';

const SubscriptionsLayer = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedBillingCycle, setSelectedBillingCycle] = useState('');

  // Fetch data on component mount
  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      setError(null);

      const options = {};
      if (selectedBillingCycle) {
        options.billing_cycle = selectedBillingCycle;
      }

      const response = await subscriptionsService.getSubscriptions(options);

      if (response.error === false && response.data) {
        setSubscriptions(response.data);
      } else {
        setError(response.message || 'Failed to fetch subscriptions');
      }
    } catch (err) {
      setError('Failed to load subscriptions');
      console.error('Error fetching subscriptions:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const formatAmount = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(amount / 100); // Assuming amount is in cents
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      active: 'bg-success-100 text-success-600',
      canceled: 'bg-danger-100 text-danger-600',
      suspended: 'bg-warning-100 text-warning-600',
      expired: 'bg-neutral-100 text-neutral-600',
    };

    return (
      <span
        className={`px-12 py-4 rounded-pill text-sm fw-medium ${
          statusStyles[status] || statusStyles.expired
        }`}
      >
        {status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown'}
      </span>
    );
  };

  return (
    <div className="row gy-4">
      <div className="col-12">
        <div className="card">
          <div className="card-header border-bottom bg-base py-16 px-24">
            <div className="d-flex align-items-center justify-content-between">
              <h6 className="text-lg fw-semibold mb-0">My Subscriptions</h6>
              <div className="d-flex align-items-center gap-3">
                {/* Billing Cycle Filter */}
                <select
                  className="form-select form-select-sm"
                  value={selectedBillingCycle}
                  onChange={(e) => setSelectedBillingCycle(e.target.value)}
                >
                  <option value="">All Billing Cycles</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card-body p-24">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : error ? (
              <div className="alert alert-danger" role="alert">
                <Icon icon="material-symbols:error-outline" className="me-2" />
                {error}
              </div>
            ) : subscriptions.filter(
                (s) =>
                  s.billing_cycle === selectedBillingCycle ||
                  !selectedBillingCycle
              ).length === 0 ? (
              <div className="text-center py-5">
                <Icon
                  icon="material-symbols:inbox-outline"
                  className="text-secondary-light text-4xl mb-3"
                />
                <h6 className="text-secondary-light">No subscriptions found</h6>
                <p className="text-sm text-secondary-light mb-0">
                  {selectedBillingCycle
                    ? 'Try adjusting your filters to see more results.'
                    : "You don't have any active subscriptions yet."}
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Trial Ends at</th>
                      <th>Status</th>
                      <th>Billing Cycle</th>
                      <th>Amount</th>
                      <th>Start Date</th>
                      <th>Next Billing</th>
                      <th>Usage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions
                      .filter(
                        (s) =>
                          s.billing_cycle === selectedBillingCycle ||
                          !selectedBillingCycle
                      )
                      .map((subscription) => (
                        <tr key={subscription.id}>
                          <td>
                            <div>
                              {subscription.trial_ends_at &&
                                new Date(subscription.trial_ends_at) >
                                  new Date() && (
                                  <>
                                    <small className="text-success">
                                      Trial until{' '}
                                      {formatDate(subscription.trial_ends_at)}
                                    </small>
                                  </>
                                )}
                            </div>
                          </td>
                          <td>{getStatusBadge(subscription.status)}</td>
                          <td>
                            <span className="text-capitalize">
                              {subscription.billing_cycle}
                            </span>
                          </td>
                          <td>
                            <span className="fw-medium">
                              {formatAmount(
                                subscription.amount,
                                subscription.currency
                              )}
                            </span>
                          </td>
                          <td>{formatDate(subscription.starts_at)}</td>
                          <td>
                            {subscription.status === 'active'
                              ? formatDate(subscription.next_billing_date)
                              : 'N/A'}
                          </td>
                          <td>
                            <div className="text-sm">
                              <div>Visits: {subscription.visits_used || 0}</div>
                              <div>
                                Conversions:{' '}
                                {subscription.conversions_used || 0}
                              </div>
                              <div>
                                Campaigns: {subscription.campaigns_used || 0}
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionsLayer;
