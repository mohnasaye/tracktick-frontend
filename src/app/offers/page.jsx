import Breadcrumb from '@/components/Breadcrumb';
import OffersLayer from '@/components/OffersLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

export const metadata = {
  title: 'Offers - Growth Sales',
  description: 'Manage and track all your offers with Growth Sales. Create, edit, and monitor offer performance.',
};

const Page = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Offers" />

        {/* OffersLayer */}
        <OffersLayer />
      </MasterLayout>
    </>
  );
};

export default Page;
