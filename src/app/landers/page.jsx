import Breadcrumb from '@/components/Breadcrumb';
import LandersLayer from '@/components/LandersLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

export const metadata = {
  title: 'Landers - Growth Sales',
  description: 'Manage and track all your landers with Growth Sales. Create, edit, and monitor lander performance.',
};

const Page = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Landers" />

        {/* LandersLayer */}
        <LandersLayer />
      </MasterLayout>
    </>
  );
};

export default Page;
