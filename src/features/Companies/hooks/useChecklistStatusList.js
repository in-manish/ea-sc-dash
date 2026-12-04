import { useCallback, useEffect, useRef, useState } from 'react';
import { checklistReminderApi } from '../api/checklistReminderApi';
import { buildStatusQuery } from '../domain/checklistStatusFilters';
import { parseStatusResponse, parseStatusSummary } from '../domain/checklistStatusRows';

const EMPTY = { rows: [], count: 0, summary: parseStatusSummary(null) };

/**
 * Exhibitor checklist status list. Keeps the last good page on screen while
 * refreshing (loading = the latest request has not answered yet).
 * 401 → onUnauthorized, 403 → denied.
 */
export function useChecklistStatusList({ eventId, token, filters, page, enabled, onUnauthorized }) {
  const [data, setData] = useState(EMPTY);
  const [result, setResult] = useState({ key: null, error: '', denied: false });
  const [reloadKey, setReloadKey] = useState(0);
  const unauthorizedRef = useRef(onUnauthorized);
  useEffect(() => {
    unauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);

  const query = buildStatusQuery(filters, page);
  const requestKey = enabled && eventId && token ? `${eventId}|${query}|${reloadKey}` : null;
  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    if (!requestKey) return undefined;
    let active = true;
    checklistReminderApi
      .listCompanyStatus(eventId, token, query)
      .then((payload) => {
        if (!active) return;
        setData(parseStatusResponse(payload));
        setResult({ key: requestKey, error: '', denied: false });
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) unauthorizedRef.current?.();
        setResult({
          key: requestKey,
          error: err.status === 401 || err.status === 403 ? '' : err.message || 'Failed to load exhibitor status.',
          denied: err.status === 403,
        });
      });
    return () => {
      active = false;
    };
  }, [requestKey, eventId, token, query]);

  const loading = Boolean(requestKey) && result.key !== requestKey;
  return { ...data, loading, error: loading ? '' : result.error, denied: result.denied, reload };
}
