'use client';

import {useEffect, useState, useRef} from 'react';
import {useSearchParams} from 'next/navigation';
import TrafficSourcesLayer from '@/components/TrafficSourcesLayer';
import GoogleAdsCustomersPopup from '@/components/GoogleAdsCustomersPopup';
import MasterLayout from '@/masterLayout/MasterLayout';
import {Breadcrumb} from 'react-bootstrap';
import {withAuth} from '@/components/withAuth';

const TrafficSourcesPage = () => {
  const searchParams = useSearchParams();
  const [showCustomersPopup, setShowCustomersPopup] = useState(false);
  const [adAccountId, setAdAccountId] = useState('');
  const trafficSourcesRef = useRef();

  // Check URL parameters for success status
  useEffect(() => {
    const status = searchParams.get('status');
    const ad = searchParams.get('ad');

    if (status === 'success' && ad) {
      setAdAccountId(ad);
      setShowCustomersPopup(true);
    }
  }, [searchParams]);

  const handleClosePopup = () => {
    setShowCustomersPopup(false);
    setAdAccountId('');
  };

  const handleCustomerSaved = () => {
    // Refetch traffic sources after customer is saved
    if (trafficSourcesRef.current?.refetchTrafficSources) {
      trafficSourcesRef.current.refetchTrafficSources();
    } else {
      console.log('refetchTrafficSources not found in ref');
    }
  };

  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title="Traffic Sources" />

        {/* TrafficSourcesLayer */}
        <TrafficSourcesLayer ref={trafficSourcesRef} />

        {/* Google Ads Customers Popup */}
        <GoogleAdsCustomersPopup
          isOpen={showCustomersPopup}
          onClose={handleClosePopup}
          adAccountId={adAccountId}
          onCustomerSaved={handleCustomerSaved}
        />
      </MasterLayout>
    </>
  );
};

export default withAuth(TrafficSourcesPage);
