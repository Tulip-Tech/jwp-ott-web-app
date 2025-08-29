import React, { useState } from 'react';
import { modalURLFromLocation } from '@jwp/ott-ui-react-next/src/utils/location';

import EditCardDetailsForm from '../../../components/EditForm/EditCardDetailsForm';
import EditCardPaymentForm from '../../../components/EditCardPaymentForm/EditCardPaymentForm';
import useNextLocation from '../../../hooks/useNextLocation';
import { useNextNavigate } from '../../../hooks/useNextNavigate';

const EditCardDetails = () => {
  const location = useNextLocation();
  const navigate = useNextNavigate();
  const [updatingCardDetails, setUpdatingCardDetails] = useState(false);

  const closeHandler = () => {
    navigate(modalURLFromLocation(location, null), { replace: false });
  };

  const renderPaymentMethod = () => {
    return <EditCardPaymentForm onCancel={closeHandler} setUpdatingCardDetails={setUpdatingCardDetails} />;
  };

  return <EditCardDetailsForm onCancel={closeHandler} renderPaymentMethod={renderPaymentMethod} submitting={updatingCardDetails} />;
};

export default EditCardDetails;
