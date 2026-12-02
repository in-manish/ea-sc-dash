/**
 * Rules for the organizer "verify offline payment" action, mirroring
 * EA OrderService.verify_offline_payment:
 * - status must be pay_later or pending
 * - is_verified must be false
 * - the order must have an offline_payment_reference: the exhibitor's upload, or a
 *   supporting document the organizer attaches in the same verify call
 */

export const PROOF_ACCEPT = 'image/*,application/pdf';
export const MAX_PROOF_BYTES = 10 * 1024 * 1024;

export const VERIFIABLE_STATUSES = ['pay_later', 'pending'];

export function getPaymentProofUrl(order) {
  if (!order) return null;
  return order.payment?.offline?.file_url || order.offline_payment_reference || null;
}

/** True when the Verify action should be offered for this order. */
export function isVerifyCandidate(order) {
  return Boolean(order) && !order.is_verified && VERIFIABLE_STATUSES.includes(order.status);
}

/** True when EA will accept the verify call: proof already exists or a file is attached now. */
export function canVerifyOfflinePayment(order, attachedFile) {
  return isVerifyCandidate(order) && Boolean(attachedFile || getPaymentProofUrl(order));
}

/** Returns an error message for an unacceptable attachment, or null. */
export function validateProofFile(file) {
  if (!file) return null;
  const okType = file.type?.startsWith('image/') || file.type === 'application/pdf';
  if (!okType) return 'Attach an image or a PDF.';
  if (file.size > MAX_PROOF_BYTES) return 'File is larger than 10 MB.';
  return null;
}

export function isPdfUrl(url) {
  return typeof url === 'string' && /\.pdf(\?|#|$)/i.test(url);
}

/** Local patch applied to an order after a successful verify. */
export function markOrderVerified(order) {
  if (!order) return order;
  const offline = order.payment?.offline
    ? { ...order.payment.offline, is_verified: true, status: 'paid' }
    : order.payment?.offline;
  return {
    ...order,
    is_verified: true,
    status: 'paid',
    payment: order.payment ? { ...order.payment, offline } : order.payment,
  };
}

/**
 * EA sends `{ success: false, error, details }`; `details` is often str(ValidationError),
 * e.g. "[ErrorDetail(string='Order is already verified', code='invalid')]".
 */
export function parseVerifyError(body, status) {
  const raw = body?.details || body?.detail || body?.error || '';
  const text = String(raw);
  const match = text.match(/string='([^']*)'/) || text.match(/string="([^"]*)"/);
  const message = match ? match[1] : text;
  if (message) return message;
  if (status === 403) return 'Only organizers can verify payments.';
  if (status === 404) return 'Order not found for this event.';
  return 'Verification failed. Please try again.';
}
