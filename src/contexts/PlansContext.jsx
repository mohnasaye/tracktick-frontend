'use client';
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { plansService } from '../lib/api';
import { sortPlans, getActivePlans } from '../lib/utils/planUtils';

// Create context
const PlansContext = createContext();

// Action types
const PLANS_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_PLANS: 'SET_PLANS',
  SET_ERROR: 'SET_ERROR',
  SET_SELECTED_PLAN: 'SET_SELECTED_PLAN',
  SET_BILLING_CYCLE: 'SET_BILLING_CYCLE',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Initial state
const initialState = {
  plans: [],
  selectedPlan: null,
  billingCycle: 'monthly', // 'monthly' or 'yearly'
  loading: false,
  error: null,
};

// Reducer function
const plansReducer = (state, action) => {
  switch (action.type) {
    case PLANS_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case PLANS_ACTIONS.SET_PLANS:
      return {
        ...state,
        plans: action.payload,
        loading: false,
        error: null,
      };

    case PLANS_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case PLANS_ACTIONS.SET_SELECTED_PLAN:
      return {
        ...state,
        selectedPlan: action.payload,
      };

    case PLANS_ACTIONS.SET_BILLING_CYCLE:
      return {
        ...state,
        billingCycle: action.payload,
      };

    case PLANS_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Plans Provider Component
export const PlansProvider = ({ children }) => {
  const [state, dispatch] = useReducer(plansReducer, initialState);

  // Fetch plans function with optional limit
  const fetchPlans = async (options = {}) => {
    dispatch({ type: PLANS_ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await plansService.getPlans(options);
      const plans = response.data || [];
      const activePlans = getActivePlans(plans);
      const sortedPlans = sortPlans(activePlans);

      dispatch({
        type: PLANS_ACTIONS.SET_PLANS,
        payload: sortedPlans,
      });
    } catch (error) {
      dispatch({
        type: PLANS_ACTIONS.SET_ERROR,
        payload: error.message || 'Failed to fetch plans',
      });
    }
  };

  // Select plan function
  const selectPlan = (plan) => {
    dispatch({
      type: PLANS_ACTIONS.SET_SELECTED_PLAN,
      payload: plan,
    });
  };

  // Set billing cycle function
  const setBillingCycle = (cycle) => {
    dispatch({
      type: PLANS_ACTIONS.SET_BILLING_CYCLE,
      payload: cycle,
    });
  };

  // Clear error function
  const clearError = () => {
    dispatch({ type: PLANS_ACTIONS.CLEAR_ERROR });
  };

  // Fetch plans on mount
  useEffect(() => {
    fetchPlans();
  }, []);

  // Context value
  const value = {
    // State
    ...state,

    // Actions
    fetchPlans,
    selectPlan,
    setBillingCycle,
    clearError,

    // Computed values
    activePlans: getActivePlans(state.plans),
    sortedPlans: sortPlans(state.plans),
  };

  return (
    <PlansContext.Provider value={value}>{children}</PlansContext.Provider>
  );
};

// Custom hook to use plans context
export const usePlans = () => {
  const context = useContext(PlansContext);

  if (!context) {
    throw new Error('usePlans must be used within a PlansProvider');
  }

  return context;
};

// Export action types for testing
export { PLANS_ACTIONS };
