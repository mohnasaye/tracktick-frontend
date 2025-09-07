'use client';
import React from 'react';
import { Button } from '../ui/button';
import { ArrowRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { usePlans } from '../../contexts/PlansContext';
import { useCheckout } from '../../hooks/useCheckout';
import PlanCard from './PlanCard';
import PricingToggle from './PricingToggle';
import { getLandingPagePlans } from '../../lib/utils/planUtils';

const PlansSummary = ({ className = '' }) => {
  const { plans, loading, error, billingCycle, setBillingCycle, selectPlan } =
    usePlans();
  const {
    handlePlanSelection,
    isLoading: checkoutLoading,
    authLoading: checkoutAuthLoading,
    error: checkoutError,
    clearError,
  } = useCheckout();

  const handlePlanSelect = async (plan, billingCycle) => {
    selectPlan(plan);
    clearError(); // Clear any previous checkout errors
    await handlePlanSelection(plan, billingCycle);
  };

  const landingPlans = getLandingPagePlans(plans);
  const maxDiscount = Math.max(
    ...plans.map((p) => p.yearly_discount_percentage || 0)
  );

  if (loading) {
    return (
      <section className={`py-20 bg-gray-50 ${className}`}>
        <div className="container px-4 md:px-6">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mx-auto mb-8"></div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg p-6 shadow-lg">
                    <div className="h-24 bg-gray-200 rounded mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={`py-20 bg-gray-50 ${className}`}>
        <div className="container px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Unable to Load Plans
            </h2>
            <p className="text-gray-600 mb-8">{error}</p>
            <Button onClick={() => window.location.reload()} variant="outline">
              Try Again
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 bg-gray-50 ${className}`}>
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-green-600">Perfect Plan</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Start tracking your campaigns today with our powerful analytics
            platform. No setup fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <PricingToggle
            billingCycle={billingCycle}
            onToggle={setBillingCycle}
            maxDiscount={maxDiscount}
            className="mb-8"
          />

          {/* Checkout Error Display */}
          {checkoutError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg max-w-md mx-auto">
              <div className="flex items-center text-red-700">
                <AlertCircle className="h-4 w-4 mr-2" />
                <span className="text-sm">{checkoutError}</span>
              </div>
              <button
                onClick={clearError}
                className="text-red-600 hover:text-red-800 text-xs underline mt-1"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>

        {/* Plans Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto mb-12 pt-4">
          {landingPlans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
              isPopular={plan.is_popular}
              isCompact={true}
              onSelect={handlePlanSelect}
              isLoading={checkoutLoading || checkoutAuthLoading}
            />
          ))}
        </div>

        {/* View All Plans CTA */}
        <div className="text-center">
          <Link href="/pricing">
            <Button
              size="lg"
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              View All Plans & Features
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PlansSummary;
