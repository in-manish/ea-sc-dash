// SnapCard login for EA organizers / staff (single sign-in):
// SnapCard OTP → SnapCard token → EA login session (evc/auth/session/) → staff user (evc/me/staff/).
import { getProjectApiUrl } from '../../../config';

const JSON_HEADERS = { Accept: 'application/json', 'Content-Type': 'application/json' };

const send = async (url, options) => {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
};

const scUrl = (path) => `${getProjectApiUrl('SC')}${path}`;
const eaUrl = (path) => `${getProjectApiUrl('EA')}${path}`;

export const requestSnapCardOtp = (payload) =>
  send(scUrl('/user/request_otp/'), { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(payload) });

export const snapCardLogin = (payload) =>
  send(scUrl('/user/login/'), { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(payload) });

/** SnapCard token → EA session token (1 day). */
export const startEASession = (scToken) =>
  send(eaUrl('/evc/auth/session/'), { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ sc_token: scToken }) });

/** Staff user behind the EA session: same shape as /organizers/signin/ without auth_token. */
export const fetchMyStaff = (eaToken) =>
  send(eaUrl('/evc/me/staff/'), { headers: { Accept: 'application/json', 'EA-TOKEN': eaToken } });

/** Ends this device's EA session (best effort). */
export const endEASession = (eaToken) =>
  send(eaUrl('/evc/auth/logout/'), { method: 'POST', headers: { Accept: 'application/json', 'EA-TOKEN': eaToken } });
