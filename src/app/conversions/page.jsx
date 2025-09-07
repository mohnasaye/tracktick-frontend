import Breadcrumb from '@/components/Breadcrumb';
import ConversionsLayer from '@/components/ConversionsLayer';
import MasterLayout from '@/masterLayout/MasterLayout';

export const metadata = {
  title: 'Conversions - Growth Sales',
  description: 'Track and manage all your conversions with Growth Sales. Monitor conversion performance and analytics.',
};

const Page = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Conversions" />

        {/* ConversionsLayer */}
        <ConversionsLayer />
      </MasterLayout>
    </>
  );
};

export default Page;
