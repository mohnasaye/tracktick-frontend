import Breadcrumb from '@/components/Breadcrumb';
import AffiliateNetworksLayer from '@/components/AffiliateNetworksLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

export const metadata = {
  title: 'Affiliate Networks - Growth Sales',
  description: 'Manage and track all your affiliate networks with Growth Sales. Create, edit, and monitor network performance.',
};

const Page = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Affiliate Networks" />

        {/* AffiliateNetworksLayer */}
        <AffiliateNetworksLayer />
      </MasterLayout>
    </>
  );
};

export default Page;
