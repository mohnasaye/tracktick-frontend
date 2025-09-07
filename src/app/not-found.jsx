'use client';
import {Suspense} from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import {useAuth} from '@/hooks/useApi';

import ErrorLayer from '@/components/ErrorLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

const NotFoundContent = () => {
  const {isAuthenticated, loading} = useAuth();

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // If user is authenticated, show the dashboard layout
  if (isAuthenticated) {
    return (
      <MasterLayout>
        <Breadcrumb title="404" />
        <ErrorLayer />
      </MasterLayout>
    );
  }

  // If user is not authenticated, show plain error page without dashboard layout
  return <ErrorLayer />;
};

export default function NotFound() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>
      }>
      <NotFoundContent />
    </Suspense>
  );
}
