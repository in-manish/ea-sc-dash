import { useEffect, useRef, useState } from 'react';
import { checklistReminderApi } from '../api/checklistReminderApi';
import { parseHistoryItem } from '../domain/checklistStatusRows';

/** Every checklist reminder one company received, newest first. companyId null = idle. */
export function useCompanyReminderHistory({ eventId, companyId, token, onUnauthorized, reloadKey = 0 }) {
  const [result, setResult] = useState({ key: null, items: [], error: '' });
  const unauthorizedRef = useRef(onUnauthorized);
  useEffect(() => {
    unauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);

  const requestKey = eventId && companyId && token ? `${eventId}|${companyId}|${reloadKey}` : null;

  useEffect(() => {
    if (!requestKey) return undefined;
    let active = true;
    checklistReminderApi
      .getCompanyReminders(eventId, companyId, token)
      .then((payload) => {
        if (active) {
          setResult({ key: requestKey, items: (payload?.results || []).map(parseHistoryItem), error: '' });
        }
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) unauthorizedRef.current?.();
        setResult({ key: requestKey, items: [], error: err.message || 'Failed to load reminder history.' });
      });
    return () => {
      active = false;
    };
  }, [requestKey, eventId, companyId, token]);

  const current = requestKey && result.key === requestKey;
  return {
    items: current ? result.items : [],
    loading: Boolean(requestKey) && !current,
    error: current ? result.error : '',
  };
}
