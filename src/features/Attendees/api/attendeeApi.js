import { getApiUrl } from '../../../config';
import {
  parseAttendeeError,
  attendeeFieldErrors,
} from '../domain/parseAttendeeError';

const authHeaders = (token) => ({
  Accept: 'application/json, text/plain, */*',
  Authorization: `Token ${token}`,
  'Content-Type': 'application/json',
});

async function throwParsed(response) {
  const result =
    response.status === 404
      ? null
      : await response.json().catch(() => null);
  const error = new Error(parseAttendeeError(result, response.status));
  error.status = response.status;
  error.data = result;
  error.fieldErrors = attendeeFieldErrors(result);
  throw error;
}

export const attendeeApi = {
  /** GET /events/:eventId/attendees/:uuid/ */
  async getAttendee(eventId, uuid, token) {
    const response = await fetch(
      `${getApiUrl()}/events/${eventId}/attendees/${uuid}/`,
      { method: 'GET', headers: authHeaders(token) },
    );
    if (!response.ok) await throwParsed(response);
    return response.json();
  },

  /**
   * PATCH /events/:eventId/attendees/:uuid/
   * Full body (not sparse). Mirror GET then change fields.
   */
  async updateAttendee(eventId, uuid, token, payload) {
    const response = await fetch(
      `${getApiUrl()}/events/${eventId}/attendees/${uuid}/`,
      {
        method: 'PATCH',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      },
    );
    if (!response.ok) await throwParsed(response);
    return response.json();
  },

  /**
   * PATCH /events/:eventId/attendees/:uuid/sc-account/ — "Edit SnapCard Account": EA forwards the change of
   * the linked person's name / email / phone to SnapCard. Body: only the changed fields. Returns the attendee.
   * 400 with field errors when SnapCard refuses (verified email / phone, or owned by another person).
   */
  async updateScAccount(eventId, uuid, token, payload) {
    const response = await fetch(
      `${getApiUrl()}/events/${eventId}/attendees/${uuid}/sc-account/`,
      { method: 'PATCH', headers: authHeaders(token), body: JSON.stringify(payload) },
    );
    if (!response.ok) await throwParsed(response);
    return response.json();
  },

  /**
   * DELETE /events/:eventId/attendees/:uuid/sc-link/ — "Remove SnapCard Account". EA refuses (400) while
   * the person has meetings or meeting requests in this event through this badge.
   */
  async removeScAccount(eventId, uuid, token) {
    const response = await fetch(
      `${getApiUrl()}/events/${eventId}/attendees/${uuid}/sc-link/`,
      { method: 'DELETE', headers: authHeaders(token) },
    );
    if (!response.ok) await throwParsed(response);
    return response.json();
  },

  /**
   * DELETE /events/:eventId/attendees/
   * Body `users` = badge uuids. Without force_delete EA refuses badges that still
   * have linked meetings; with it, those meetings lose that badge (SET_NULL).
   * All-or-nothing transaction.
   */
  async deleteAttendees(eventId, uuids, token, { forceDelete = false } = {}) {
    const response = await fetch(
      `${getApiUrl()}/events/${eventId}/attendees/`,
      {
        method: 'DELETE',
        headers: authHeaders(token),
        body: JSON.stringify(
          forceDelete ? { users: uuids, force_delete: true } : { users: uuids },
        ),
      },
    );
    if (!response.ok) await throwParsed(response);
  },
};
