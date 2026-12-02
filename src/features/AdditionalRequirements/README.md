# AdditionalRequirements

Organizer actions on Additional Requirements (AR) orders. The orders list itself is still the legacy page
`src/pages/AdditionalRequirementsOrders.jsx`.

## Verify offline payment

- API: `POST /admin/events/:id/additional-requirements/orders/:order_id/verify-offline-payment/`
  (EA `AdminVerifyOfflinePaymentView`, organizer only), sent as `multipart/form-data`:
  `notes` (optional) and `offline_payment_reference` (optional file = supporting document).
  Effect: `is_verified=true`, `status=paid`; notes → `billing_details_json.admin_notes`; audit entry in
  `admin_actions` (with `reference_uploaded_by_admin` + `previous_reference` when a file was attached).
- EA rejects (400) unless: status is `pay_later` or `pending`, not already verified, and the order has
  proof — either the exhibitor's upload (`offline-payment-upload/`) or the file attached in this call.
  An attached file replaces the existing proof (the old name is kept in the audit entry).
- UI: "Verify" button (table row + order detail) shows for unverified `pay_later`/`pending` orders and opens
  `ui/VerifyOfflinePaymentModal.jsx`: order summary, current proof (image or PDF link),
  `ui/ProofAttachField.jsx` (image/PDF, max 10 MB; required when there is no proof), optional notes.
- Errors: EA returns `{ success:false, error, details }` where `details` can be `str(ValidationError)`;
  `domain/offlinePaymentVerification.js#parseVerifyError` extracts the readable message. 401 → logout.

| File | Role |
|---|---|
| `api/offlinePaymentApi.js` | `verifyOfflinePayment(eventId, orderId, token, notes)` |
| `domain/offlinePaymentVerification.js` | eligibility, proof URL, local "verified" patch, error parsing |
| `hooks/useVerifyOfflinePayment.js` | modal target, submit / error state |
| `ui/VerifyOfflinePaymentModal.jsx` | confirm modal |
| `ui/ProofAttachField.jsx` | supporting document picker + preview |
