// SnapCard request bodies, as the meeting diary sends them (email, or the national mobile number).

export const isEmail = (contact) => String(contact || '').includes('@');

export const contactPayload = (contact) => {
  const value = String(contact || '').trim();
  if (isEmail(value)) return { email: value.toLowerCase() };
  return { phone_number: value.replace(/\D/g, '') };
};

export const loginPayload = (contact, otp) => {
  const byContact = contactPayload(contact);
  const code = String(otp || '').trim();
  const base = { username_type: byContact.email ? 'EMAIL' : 'PHONE', device_type: 'desktop', device_id: '' };
  if (byContact.email) return { ...base, email: byContact.email, email_login_code: code };
  return { ...base, phone_number: byContact.phone_number, phone_login_code: code };
};

/** First readable message from an API error body. */
export const errorText = (data, fallback) => {
  if (data && typeof data === 'object') {
    const first = data.msg || data.error || data.detail || data.message || Object.values(data)[0];
    if (first) return Array.isArray(first) ? String(first[0]) : String(first);
  }
  return fallback;
};

export const NO_STAFF_ACCESS =
  'This SnapCard account has no organizer or staff access in EA.';
