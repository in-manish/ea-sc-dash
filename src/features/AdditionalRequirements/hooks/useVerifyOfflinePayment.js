import { useCallback, useState } from 'react';
import { verifyOfflinePayment } from '../api/offlinePaymentApi';

/**
 * Holds the order being verified (modal target), submit state and error.
 * onVerified(orderId) runs after EA confirms, so the page can patch/refresh its list.
 */
export function useVerifyOfflinePayment({ eventId, token, onVerified, onUnauthorized }) {
  const [order, setOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const open = useCallback((target) => {
    setError(null);
    setOrder(target);
  }, []);

  const close = useCallback(() => {
    if (submitting) return;
    setOrder(null);
    setError(null);
  }, [submitting]);

  const submit = useCallback(async ({ notes, file } = {}) => {
    if (!order) return;
    setSubmitting(true);
    setError(null);
    try {
      await verifyOfflinePayment(eventId, order.id, token, { notes, file });
      onVerified?.(order.id);
      setOrder(null);
    } catch (err) {
      if (err.status === 401) onUnauthorized?.();
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }, [eventId, token, order, onVerified, onUnauthorized]);

  return { order, submitting, error, open, close, submit };
}
