import { useState } from 'react';
import { requestSnapCardOtp, snapCardLogin, startEASession, fetchMyStaff } from '../api/snapCardLoginApi';
import { contactPayload, loginPayload, errorText, NO_STAFF_ACCESS } from '../domain/snapCardPayloads';

/**
 * Two steps: send the SnapCard code, then sign in. onSignedIn(user, eaToken) gets the staff user
 * (as /organizers/signin/ returns it) and the EA session token, used as "Authorization: Token <..>".
 */
export const useSnapCardLogin = (onSignedIn) => {
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (work) => {
    setLoading(true);
    setError('');
    try {
      await work();
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sendCode = (contact) => run(async () => {
    const res = await requestSnapCardOtp(contactPayload(contact));
    if (!res.ok) throw new Error(errorText(res.data, 'Could not send the code.'));
    setOtpSent(true);
  });

  const signIn = (contact, otp) => run(async () => {
    const login = await snapCardLogin(loginPayload(contact, otp));
    const scToken = login.data?.auth_token?.Token;
    if (!login.ok || !scToken) throw new Error(errorText(login.data, 'Incorrect code.'));
    const session = await startEASession(scToken);
    if (!session.ok) throw new Error(errorText(session.data, 'Could not start the EA session.'));
    const eaToken = session.data.ea_token;
    const staff = await fetchMyStaff(eaToken);
    if (staff.status === 403) throw new Error(NO_STAFF_ACCESS);
    if (!staff.ok) throw new Error(errorText(staff.data, 'Could not load your EA account.'));
    // snapcard: kept to renew the 1-day EA session (useEASessionRefresh).
    const snapcard = { token: scToken, expires_at: session.data.expires_at };
    onSignedIn({ ...staff.data, auth_token: { key: eaToken }, auth_scheme: 'ea-session', snapcard }, eaToken);
  });

  return { otpSent, setOtpSent, loading, error, sendCode, signIn };
};
