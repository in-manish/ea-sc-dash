import { getApiUrl } from '../../../config';
import { readApiError } from '../../ScanLocations/api/readApiError';

const headers = (token) => ({
  Accept: 'application/json',
  Authorization: `Token ${token}`,
  'Content-Type': 'application/json',
});

const attendeeUrl = (eventId, badgeId) =>
  `${getApiUrl()}/events/${eventId}/coexhibitor/attendees/${badgeId}/`;

/**
 * Exhibitor / co-exhibitor POC login (ea.User) — EA source of truth for the portal login.
 * Uses the existing organizer-allowed co-exhibitor attendee endpoint.
 */
export const pocLoginApi = {
  /** GET /events/:eventId/coexhibitor/attendees/:badgeId/ → badge with user { id, email } */
  async get(eventId, badgeId, token) {
    const response = await fetch(attendeeUrl(eventId, badgeId), { headers: headers(token) });
    if (!response.ok) await readApiError(response);
    return response.json();
  },

  /**
   * PATCH /events/:eventId/coexhibitor/attendees/:badgeId/
   * Updates the POC login first; a new email re-links the badge to that SnapCard account.
   */
  async update(eventId, badgeId, token, body) {
    const response = await fetch(attendeeUrl(eventId, badgeId), {
      method: 'PATCH',
      headers: headers(token),
      body: JSON.stringify(body),
    });
    if (!response.ok) await readApiError(response);
    return response.json().catch(() => ({}));
  },
};
