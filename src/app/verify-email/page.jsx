import VerifyOTPLayer from '@/components/VerifyOTPLayer';

export const metadata = {
  title: 'WowDash NEXT JS - Email Verification',
  description:
    'Verify your email address to complete the registration process.',
};

const Page = () => {
  return (
    <>
      {/* VerifyOTPLayer */}
      <VerifyOTPLayer />
    </>
  );
};

export default Page;
