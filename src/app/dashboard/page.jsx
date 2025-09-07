'use client';

import DashBoardLayerOne from '@/components/DashBoardLayerOne';
import MasterLayout from '@/masterLayout/MasterLayout';
import { Breadcrumb } from 'react-bootstrap';
import { withAuth } from '@/components/withAuth';

const DashboardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="AI" />

        {/* DashBoardLayerOne */}
        <DashBoardLayerOne />
      </MasterLayout>
    </>
  );
};

export default withAuth(DashboardPage);
