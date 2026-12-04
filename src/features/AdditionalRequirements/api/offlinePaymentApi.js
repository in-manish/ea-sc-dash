import { getApiUrl } from '../../../config';
import { parseVerifyError } from '../domain/offlinePaymentVerification';

/**
 * POST /admin/events/:eventId/additional-requirements/orders/:orderId/verify-offline-payment/
 * EA AdminVerifyOfflinePaymentView (organizer only). multipart/form-data:
 * - notes (optional) → billing_details_json.admin_notes
 * - offline_payment_reference (optional file) → supporting document; replaces any existing proof.
 *   Required when the order has no proof yet (e.g. pay_later without an exhibitor upload).
 * Sets is_verified=true and status=paid.
 */
export async function verifyOfflinePayment(eventId, orderId, token, { notes, file } = {}) {
  const formData = new FormData();
  const trimmed = (notes || '').trim();
  if (trimmed) formData.append('notes', trimmed);
  if (file) formData.append('offline_payment_reference', file);

  const response = await fetch(
    `${getApiUrl()}/admin/events/${eventId}/additional-requirements/orders/${orderId}/verify-offline-payment/`,
    {
      method: 'POST',
      headers: { Accept: 'application/json', Authorization: `Token ${token}` },
      body: formData,
    },
  );
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(parseVerifyError(body, response.status));
    error.status = response.status;
    throw error;
  }
  return body;
}
