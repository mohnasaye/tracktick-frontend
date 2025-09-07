'use client';
import React from 'react';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import {
  formatPrice,
  getFeatureList,
  getPriceForBillingCycle,
  getTrialText,
  hasTrial,
} from '../../lib/utils/planUtils';
import { BILLING_CYCLES } from '../../lib/constants/plans';

const PlanCard = ({
  plan,
  billingCycle = BILLING_CYCLES.MONTHLY,
  isPopular = false,
  isCompact = false,
  onSelect,
  className = '',
  isLoading = false,
}) => {
  const price = getPriceForBillingCycle(plan, billingCycle);
  const features = getFeatureList(plan);
  const trialText = getTrialText(plan);
  const hasTrialPeriod = hasTrial(plan);

  const handleSelect = () => {
    if (onSelect) {
      onSelect(plan, billingCycle);
    }
  };

  const getButtonText = () => {
    if (plan.is_free) return 'Get Started Free';
    if (hasTrialPeriod) return 'Start Free Trial';
    return 'Get Started';
  };

  const getButtonClassName = () => {
    let baseClasses =
      'w-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl';

    if (isPopular) {
      return `${baseClasses} bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white hover:from-green-600 hover:via-green-700 hover:to-green-800 border-0`;
    } else if (plan.is_free) {
      return `${baseClasses} bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 hover:from-gray-200 hover:to-gray-300 border border-gray-300`;
    } else {
      return `${baseClasses} bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 border-0`;
    }
  };

  return (
    <div className="relative transition-all duration-300 hover:shadow-1xl hover:-translate-y-1">
      {isPopular && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
          <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white py-2.5 text-sm font-bold shadow-lg rounded-full text-center">
            ⭐ Most Popular
          </Badge>
        </div>
      )}

      <Card
        className={`
        ${
          isPopular
            ? 'border-2 border-green-500 shadow-xl bg-gradient-to-b from-white to-green-50/30'
            : 'border border-gray-200 hover:border-green-300 bg-white'
        }
        ${isCompact ? 'h-auto' : 'h-full'}
        rounded-2xl
        ${className}
      `}
      >
        <CardHeader
          className={`text-center ${isCompact ? 'pb-4 pt-6' : 'pb-6 pt-8'} ${
            isPopular ? 'pt-12' : ''
          }`}
        >
          <div className="space-y-3">
            <CardTitle
              className={`${
                isCompact ? 'text-xl' : 'text-2xl'
              } font-bold text-gray-900`}
            >
              {plan.name}
            </CardTitle>

            {!isCompact && (
              <CardDescription className="text-sm text-gray-600 px-2 leading-relaxed">
                {plan.description}
              </CardDescription>
            )}

            <div className={`space-y-3 ${isCompact ? 'pt-2' : 'pt-4'}`}>
              <div className="flex items-baseline justify-center space-x-1">
                <span className="text-sm text-gray-500 font-medium">
                  {!plan.is_free &&
                    (billingCycle === BILLING_CYCLES.YEARLY ? 'USD' : 'USD')}
                </span>
                <span
                  className={`font-black text-gray-900 ${
                    isCompact ? 'text-3xl' : 'text-5xl'
                  }`}
                >
                  {formatPrice(price, plan.currency)}
                </span>
                {!plan.is_free && (
                  <span className="text-gray-500 text-sm font-medium">
                    /{billingCycle === BILLING_CYCLES.YEARLY ? 'year' : 'month'}
                  </span>
                )}
              </div>

              {billingCycle === BILLING_CYCLES.YEARLY &&
                plan.yearly_discount_percentage > 0 && (
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-bold">
                    💰 Save {plan.yearly_discount_percentage}%
                  </div>
                )}

              {trialText && !isCompact && (
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                  🎯 {trialText}
                </div>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 px-6 pb-6">
          {/* Features List */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide border-b pb-2">
              What's Included
            </h4>
            <div
              className={`space-y-3 ${
                isCompact ? 'max-h-48 overflow-y-auto' : ''
              }`}
            >
              {features
                .slice(0, isCompact ? 6 : features.length)
                .map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3 group">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5 group-hover:bg-green-200 transition-colors">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm leading-relaxed font-medium">
                      {feature}
                    </span>
                  </div>
                ))}

              {isCompact && features.length > 6 && (
                <div className="text-center pt-3 border-t">
                  <span className="text-gray-500 text-sm font-medium">
                    +{features.length - 6} more features
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <Button
              onClick={handleSelect}
              className={getButtonClassName()}
              size={isCompact ? 'default' : 'lg'}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                  Processing...
                </>
              ) : (
                <>
                  {getButtonText()}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            {trialText && isCompact && (
              <div className="text-center mt-3">
                <span className="text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded">
                  {trialText}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlanCard;
