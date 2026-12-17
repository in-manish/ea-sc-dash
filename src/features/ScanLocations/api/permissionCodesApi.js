import { getApiUrl } from '../../../config';
import { readApiError } from './readApiError';

function authHeaders(token, extra = {}) {
  return {
    Accept: 'application/json',
    Authorization: `Token ${token}`,
    ...extra,
  };
}

function codesUrl(eventId, id) {
  const base = `${getApiUrl()}/events/${eventId}/permission-codes/`;
  return id == null ? base : `${base}${id}/`;
}

// One list request per event, shared by every component that shows the codes (attendee table, filter
// drawer, create / edit attendee): a running request is reused and the result kept for LIST_CACHE_MS.
// Any create / update / delete of a code clears it, so the next read is fresh.
const LIST_CACHE_MS = 60 * 1000;
const listCache = new Map(); // `${url}|${token}` -> { promise, at }

function clearListCache(eventId) {
  const prefix = `${codesUrl(eventId)}|`;
  for (const key of listCache.keys()) {
    if (key.startsWith(prefix)) listCache.delete(key);
  }
}

async function fetchPermissionCodes(token, eventId) {
  const response = await fetch(codesUrl(eventId), { headers: authHeaders(token) });
  if (!response.ok) {
    await readApiError(response, {
      fallback: 'Failed to load permission codes.',
      forbidden: 'You do not have access to permission codes for this event.',
    });
  }
  return response.json();
}

/**
 * GET /events/:eventId/permission-codes/ — organizer, scan, print, kiosk. Shared and kept for 60 s;
 * fresh: true skips the kept result (Refresh buttons).
 */
export function listPermissionCodes(token, eventId, { fresh = false } = {}) {
  if (fresh) clearListCache(eventId);
  const key = `${codesUrl(eventId)}|${token}`;
  const cached = listCache.get(key);
  if (cached && Date.now() - cached.at < LIST_CACHE_MS) return cached.promise;
  const promise = fetchPermissionCodes(token, eventId);
  listCache.set(key, { promise, at: Date.now() });
  promise.catch(() => {
    if (listCache.get(key)?.promise === promise) listCache.delete(key); // never keep a failure
  });
  return promise;
}

/** POST /events/:eventId/permission-codes/ — organizer only. */
export async function createPermissionCode(token, eventId, body) {
  clearListCache(eventId);
  const response = await fetch(codesUrl(eventId), {
    method: 'POST',
    headers: authHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(body),
  });
  clearListCache(eventId); // a read that ran during the write may hold the old list
  if (!response.ok) {
    await readApiError(response, {
      fallback: 'Failed to create the permission code.',
      forbidden: 'Only an organizer can create permission codes.',
    });
  }
  return response.json();
}

/** PATCH changed fields. The code itself is not renamed. */
export async function updatePermissionCode(token, eventId, id, body) {
  clearListCache(eventId);
  const response = await fetch(codesUrl(eventId, id), {
    method: 'PATCH',
    headers: authHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(body),
  });
  clearListCache(eventId); // a read that ran during the write may hold the old list
  if (!response.ok) {
    await readApiError(response, {
      fallback: 'Failed to update the permission code.',
      forbidden: 'Only an organizer can edit permission codes.',
      notFound: 'Permission code does not exist.',
    });
  }
  return response.json();
}

/** DELETE returns 204. Refused while a location or badge uses the code. */
export async function deletePermissionCode(token, eventId, id) {
  clearListCache(eventId);
  const response = await fetch(codesUrl(eventId, id), {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  clearListCache(eventId); // a read that ran during the write may hold the old list
  if (!response.ok) {
    await readApiError(response, {
      fallback: 'Failed to delete the permission code.',
      forbidden: 'Only an organizer can delete permission codes.',
      notFound: 'Permission code does not exist.',
    });
  }
}
