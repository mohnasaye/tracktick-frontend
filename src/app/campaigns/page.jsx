'use client';

import CampaignOverview from '@/components/CampaignOverview';
import MasterLayout from '@/masterLayout/MasterLayout';
import TailwindBreadcrumb from '@/components/TailwindBreadcrumb';
import { withAuth } from '@/components/withAuth';

const CampaignsPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <TailwindBreadcrumb title="Campaigns" />

        {/* Campaign Overview Component */}
        <CampaignOverview />
      </MasterLayout>
    </>
  );
};

export default withAuth(CampaignsPage);
