'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { usePlans } from '../../contexts/PlansContext';
import { useCheckout } from '../../hooks/useCheckout';
import PlanCard from '../../components/plans/PlanCard';
import PricingToggle from '../../components/plans/PricingToggle';

const PricingPageContent = () => {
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

  const maxDiscount = Math.max(
    ...plans.map((p) => p.yearly_discount_percentage || 0)
  );

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header currentPage="pricing" />
        <main className="flex-1">
          <section className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-green-50">
            <div className="container px-4 md:px-6 text-center">
              <div className="animate-pulse space-y-8 max-w-4xl mx-auto">
                <div className="h-12 bg-gray-200 rounded w-96 mx-auto"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
                <div className="h-8 bg-gray-200 rounded w-64 mx-auto"></div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-gradient-to-b from-white to-gray-50/50">
            <div className="container px-4 md:px-6">
              <div className="grid gap-8 md:gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-8xl mx-auto">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl shadow-lg p-6 border"
                  >
                    <div className="animate-pulse space-y-6">
                      {/* Popular Badge Skeleton */}
                      {i === 1 && (
                        <div className="flex justify-center -mt-2 mb-4">
                          <div className="h-6 bg-gradient-to-r from-green-200 to-green-300 rounded-full w-24"></div>
                        </div>
                      )}

                      {/* Header Skeleton */}
                      <div className="text-center space-y-4">
                        <div className="h-6 bg-gray-200 rounded w-20 mx-auto"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                        <div className="h-12 bg-gray-200 rounded w-24 mx-auto"></div>
                        <div className="h-4 bg-green-200 rounded w-16 mx-auto"></div>
                      </div>

                      {/* Features Skeleton */}
                      <div className="space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-20"></div>
                        {[...Array(6)].map((_, j) => (
                          <div key={j} className="flex items-center space-x-3">
                            <div className="h-4 w-4 bg-green-200 rounded-full"></div>
                            <div className="h-3 bg-gray-200 rounded flex-1"></div>
                          </div>
                        ))}
                      </div>

                      {/* Button Skeleton */}
                      <div className="h-12 bg-gradient-to-r from-green-200 to-green-300 rounded-lg"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header currentPage="pricing" />
        <main className="flex-1">
          <section className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-green-50">
            <div className="container px-4 md:px-6 text-center">
              <div className="space-y-8 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-600">
                  Unable to Load Plans
                </h1>
                <p className="text-xl text-gray-600">{error}</p>
                <Button
                  onClick={() => window.location.reload()}
                  size="lg"
                  className="bg-green-600 hover:bg-green-700"
                >
                  Try Again
                </Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header currentPage="pricing" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-green-50">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Simple, transparent{' '}
                  <span className="text-green-600">pricing</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Choose the perfect plan for your advertising needs. All plans
                  include our core tracking features with no hidden fees.
                </p>
              </div>

              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>No setup fees</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Cancel anytime</span>
                </div>
              </div>

              {/* Billing Toggle */}
              <PricingToggle
                billingCycle={billingCycle}
                onToggle={setBillingCycle}
                maxDiscount={maxDiscount}
                className="pt-8"
              />
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50/50">
          <div className="container px-4 md:px-6">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Choose Your <span className="text-green-600">Perfect Plan</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Each plan is designed to scale with your business needs
              </p>

              {/* Checkout Error Display */}
              {checkoutError && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg max-w-md mx-auto">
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

            {/* Plans Grid - Improved Responsive Layout */}
            <div className="grid gap-8 md:gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-8xl mx-auto mb-16 pt-4">
              {plans.map((plan, index) => (
                <div
                  key={plan.id}
                  className={`
                    ${plan.is_popular ? 'lg:scale-110 lg:z-10' : ''}
                    ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
                    ${
                      plans.length === 3 && index === 2
                        ? 'md:col-span-2 lg:col-span-1'
                        : ''
                    }
                  `}
                >
                  <PlanCard
                    plan={plan}
                    billingCycle={billingCycle}
                    isPopular={plan.is_popular}
                    isCompact={true}
                    onSelect={handlePlanSelect}
                    className="h-full"
                    isLoading={checkoutLoading || checkoutAuthLoading}
                  />
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="text-center">
              <div className="inline-flex items-center space-x-6 text-sm text-gray-600 bg-white rounded-full px-8 py-4 shadow-sm border">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>30-day money-back guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>No setup fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-600">
                  Everything you need to know about our pricing and plans
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Can I change plans anytime?
                    </h3>
                    <p className="text-gray-600">
                      Yes, you can upgrade or downgrade your plan at any time.
                      Changes take effect immediately and billing is prorated.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      What happens during the free trial?
                    </h3>
                    <p className="text-gray-600">
                      You get full access to all features of your chosen plan
                      for 14 days. No credit card required to start.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Do you offer refunds?
                    </h3>
                    <p className="text-gray-600">
                      We offer a 30-day money-back guarantee for all paid plans.
                      Contact support for assistance.
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      What payment methods do you accept?
                    </h3>
                    <p className="text-gray-600">
                      We accept all major credit cards, PayPal, and bank
                      transfers for Enterprise plans.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Is there a setup fee?
                    </h3>
                    <p className="text-gray-600">
                      No setup fees, ever. You only pay for your monthly or
                      yearly subscription.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Can I cancel anytime?
                    </h3>
                    <p className="text-gray-600">
                      Yes, you can cancel your subscription at any time. Your
                      account remains active until the end of your billing
                      period.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-8 max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Ready to get started?
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Join thousands of marketers who trust Growth Sales to optimize
                their campaigns and maximize ROI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg"
                >
                  Start Free Trial
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-green-600 hover:bg-white hover:text-green-600 px-8 py-3 text-lg"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PricingPageContent;
