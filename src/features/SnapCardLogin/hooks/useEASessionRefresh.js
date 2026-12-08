import { useEffect, useRef } from 'react';
import { startEASession } from '../api/snapCardLoginApi';

const REFRESH_BEFORE_MS = 15 * 60 * 1000; // renew 15 min before the 1-day EA session ends
const RETRY_MS = 60 * 1000;               // SnapCard / EA unreachable: try again in a minute
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

/**
 * SnapCard login only: keeps the EA session token fresh. Before it expires (and when the tab
 * becomes visible again after sleep) the stored SnapCard token is swapped for a new EA token via
 * evc/auth/session/. If SnapCard no longer accepts its token (logged out / blocked) → onExpired.
 * user.snapcard = { token, expires_at } is saved at login (useSnapCardLogin).
 */
export const useEASessionRefresh = (user, onRefreshed, onExpired) => {
  const callbacks = useRef({ onRefreshed, onExpired });
  useEffect(() => {
    callbacks.current = { onRefreshed, onExpired };
  });

  const scToken = user?.auth_scheme === 'ea-session' ? user?.snapcard?.token : null;
  const expiresAt = user?.snapcard?.expires_at;

  useEffect(() => {
    if (!scToken) return undefined;
    let timer;
    let cancelled = false;

    const refresh = async () => {
      const res = await startEASession(scToken).catch(() => null);
      if (cancelled) return;
      if (res?.ok && res.data?.ea_token) {
        callbacks.current.onRefreshed(res.data.ea_token, res.data.expires_at);
      } else if (res?.status === 401) {
        callbacks.current.onExpired();
      } else {
        timer = setTimeout(refresh, RETRY_MS);
      }
    };

    const schedule = () => {
      clearTimeout(timer);
      const due = Date.parse(expiresAt) - REFRESH_BEFORE_MS - Date.now();
      if (!Number.isFinite(due) || due <= 0) refresh();
      else timer = setTimeout(refresh, Math.min(due, MAX_TIMEOUT_MS));
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') schedule();
    };

    schedule();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [scToken, expiresAt]);
};
