import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getModule } from '@jwp/ott-common-next/src/modules/container';
import { useConfigStore } from '@jwp/ott-common-next/src/stores/ConfigStore';
import AccountController from '@jwp/ott-common-next/src/controllers/AccountController';
import CheckoutController from '@jwp/ott-common-next/src/controllers/CheckoutController';
import { ACCESS_MODEL } from '@jwp/ott-common-next/src/constants';
import useEventCallback from '@jwp/ott-hooks-react-next/src/useEventCallback';
import { useSearchParams } from 'next/navigation';

import Button from '../Button/Button';
import { modalURLFromLocation } from '../../utils/location';
import { useAriaAnnouncer } from '../../containers/AnnouncementProvider/AnnoucementProvider';
import useNextLocation from '../../hooks/useNextLocation';
import { useNextNavigate } from '../../hooks/useNextNavigate';

import styles from './FinalizePayment.module.scss';

type FinalizeAdyenPaymentProps = {
  onError: () => void;
};

const FinalizeAdyenPayment = ({ onError }: FinalizeAdyenPaymentProps) => {
  const accountController = getModule(AccountController);
  const checkoutController = getModule(CheckoutController);

  const { t } = useTranslation('account');
  const announce = useAriaAnnouncer();
  const navigate = useNextNavigate();
  const location = useNextLocation();

  const { accessModel } = useConfigStore(({ accessModel }) => ({ accessModel }));
  const searchParams = useSearchParams();
  const redirectResult = searchParams?.get('redirectResult');
  const orderIdQueryParam = searchParams?.get('orderId');

  const [errorMessage, setErrorMessage] = useState<string>();

  const paymentSuccessUrl = useMemo(() => {
    return modalURLFromLocation(location, accessModel === ACCESS_MODEL.SVOD ? 'welcome' : null);
  }, [accessModel, location]);

  const checkPaymentResult = useEventCallback(async (redirectResult: string) => {
    const orderId = orderIdQueryParam ? parseInt(orderIdQueryParam, 10) : undefined;

    try {
      await checkoutController.finalizeAdyenPayment({ redirectResult: decodeURI(redirectResult) }, orderId);
      await accountController.reloadSubscriptions({ retry: 10 });

      announce(t('checkout.payment_success'), 'success');
      navigate(paymentSuccessUrl);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
        onError();
      }
    }
  });

  useEffect(() => {
    if (!redirectResult) return;

    checkPaymentResult(redirectResult);
  }, [checkPaymentResult, redirectResult]);

  return (
    <>
      {errorMessage && (
        <>
          <h2 className={styles.title}>{errorMessage}</h2>
          <Button
            label={t('checkout.go_back_to_checkout')}
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate(modalURLFromLocation(location, 'checkout'))}
            fullWidth
          />
        </>
      )}
    </>
  );
};

export default FinalizeAdyenPayment;
