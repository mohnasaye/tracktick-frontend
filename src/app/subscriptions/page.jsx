'use client';
import Breadcrumb from '@/components/Breadcrumb';
import SubscriptionsLayer from '@/components/SubscriptionsLayer';
import MasterLayout from '@/masterLayout/MasterLayout';
import { withAuth } from '@/components/withAuth';

const SubscriptionsPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Account / Subscriptions" />

        {/* SubscriptionsLayer */}
        <SubscriptionsLayer />
      </MasterLayout>
    </>
  );
};

export default withAuth(SubscriptionsPage);
