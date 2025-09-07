import Breadcrumb from '@/components/Breadcrumb';
import ReportsLayer from '@/components/ReportsLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

export const metadata = {
  title: 'Reports - Campaign Metrics Dashboard',
  description: 'Comprehensive campaign metrics and performance reports for tracking ROI, CTR, CR and other key performance indicators.',
};

const Page = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Reports / Campaign Metrics" />

        {/* ReportsLayer */}
        <ReportsLayer />
      </MasterLayout>
    </>
  );
};

export default Page;
