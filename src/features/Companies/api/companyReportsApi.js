import { getApiUrl } from '../../../config';
import { parseExhibitorReportError } from '../domain/parseExhibitorReportError';
import { filenameFromContentDisposition } from '../domain/exhibitorReportDownload';
import { joinSendToEmails } from '../domain/exhibitorReportQuery';

/**
 * Company reports that had no feature API before the Companies → Reports tab:
 * company data export, invitee report and the additional-requirements order report.
 * The exhibitor and engagement reports keep their own api files.
 */

async function throwIfFailed(response) {
  if (response.ok) return;
  const result = await response.json().catch(() => ({}));
  throw parseExhibitorReportError(result, response.status);
}

async function getJson(url, token) {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json', Authorization: `Token ${token}` },
  });
  await throwIfFailed(response);
  return response.json().catch(() => ({}));
}

/**
 * GET /events/:id/company/export/ — CSV of every company (parents + co-exhibitors).
 * Server filename is "Company-Directory_{Event-Name}_{eventId}_{YYYY-MM-DD_HHMMSS}_IST.csv".
 */
export async function downloadCompanyExport(eventId, token) {
  // EA's CompanyExportView has no CSV renderer, so a bare `Accept: text/csv` gets a 406
  // ("Could not satisfy the request Accept header"). Also accepting JSON lets negotiation pass;
  // the view still returns the CSV HttpResponse, and errors come back as JSON.
  const response = await fetch(`${getApiUrl()}/events/${eventId}/company/export/`, {
    method: 'GET',
    headers: { Accept: 'text/csv, application/json', Authorization: `Token ${token}` },
  });
  await throwIfFailed(response);
  const blob = await response.blob();
  const filename = filenameFromContentDisposition(
    response.headers.get('Content-Disposition'),
    `Company-Directory_${eventId}.csv`,
  );
  return { blob, filename };
}

/** GET /events/:id/company/export/?send_to_emails=a,b — CSV emailed in the background (JSON message). */
export function emailCompanyExport(eventId, token, { emails }) {
  const params = new URLSearchParams({ send_to_emails: joinSendToEmails(emails) });
  return getJson(`${getApiUrl()}/events/${eventId}/company/export/?${params}`, token);
}

/**
 * GET /events/:id/invitee-report/?list_columns=true → { columns: [{ key, label, group, description }], default_columns }.
 * One `invites_<form>` column per invite form set up on the event. No email is sent.
 */
export function getInviteeReportColumns(eventId, token) {
  return getJson(`${getApiUrl()}/events/${eventId}/invitee-report/?list_columns=true`, token);
}

/**
 * GET /events/:id/invitee-report/?send_to_emails=a,b[&columns=k1,k2] — email only; queued.
 * `columns` = ticked column keys (EA outputs them in its own fixed order); omit → every column.
 */
export function emailInviteeReport(eventId, token, { emails, columns }) {
  const params = new URLSearchParams({ send_to_emails: joinSendToEmails(emails) });
  if (Array.isArray(columns)) params.set('columns', columns.join(','));
  return getJson(`${getApiUrl()}/events/${eventId}/invitee-report/?${params}`, token);
}

/**
 * GET /admin/events/:id/additional-requirements/orders/report/?status=paid,pay_later&send_to_emails=…
 * Always send send_to_emails: without it the backend mails the signed-in user instead
 * (and only returns a file when it has no email and there are ≤ 50 orders).
 */
export function emailOrdersReport(eventId, token, { emails, statuses }) {
  const params = new URLSearchParams({ send_to_emails: joinSendToEmails(emails) });
  if (statuses?.length) params.set('status', statuses.join(','));
  return getJson(
    `${getApiUrl()}/admin/events/${eventId}/additional-requirements/orders/report/?${params}`,
    token,
  );
}

/**
 * GET /events/:id/contractor-report/ — CSV, one row per parent exhibitor with a contractor:
 * company id / name / OBF, contractor details and contractor bands issued.
 */
export async function downloadContractorReport(eventId, token) {
  const response = await fetch(`${getApiUrl()}/events/${eventId}/contractor-report/`, {
    method: 'GET',
    headers: { Accept: 'text/csv', Authorization: `Token ${token}` },
  });
  await throwIfFailed(response);
  const blob = await response.blob();
  const filename = filenameFromContentDisposition(
    response.headers.get('Content-Disposition'),
    `Event-${eventId}-ContractorReport.csv`,
  );
  return { blob, filename };
}

/** GET /events/:id/contractor-report/?send_to_emails=a,b — CSV emailed in the background (JSON message). */
export function emailContractorReport(eventId, token, { emails }) {
  const params = new URLSearchParams({ send_to_emails: joinSendToEmails(emails) });
  return getJson(`${getApiUrl()}/events/${eventId}/contractor-report/?${params}`, token);
}

export const companyReportsApi = {
  downloadCompanyExport,
  emailCompanyExport,
  downloadContractorReport,
  emailContractorReport,
  getInviteeReportColumns,
  emailInviteeReport,
  emailOrdersReport,
};
