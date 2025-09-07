'use client';

import ABTestingOverview from '@/components/ABTestingOverview';
import MasterLayout from '@/masterLayout/MasterLayout';
import TailwindBreadcrumb from '@/components/TailwindBreadcrumb';
import { withAuth } from '@/components/withAuth';

const ABTestingPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <TailwindBreadcrumb title="AB Testing" />

        {/* AB Testing Overview Component */}
        <ABTestingOverview />
      </MasterLayout>
    </>
  );
};

export default withAuth(ABTestingPage);
