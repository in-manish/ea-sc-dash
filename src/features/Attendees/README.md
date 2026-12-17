# Attendees feature

Event attendee list, filters, WhatsApp send, attendee-type email drafts, e-badge jobs, SC badge sync, attendees report, edit badge, and event upload history (Attendees tab).

**Entry:** `ui/AttendeesPage.jsx` (default export via `index.js`)  
**Page re-export:** `src/pages/Attendees.jsx`

## Layout

| Path | Owns |
|------|------|
| `constants.js` | Pill colors, action button style, filter URL keys |
| `api/` | Report + single-attendee GET/PATCH (`attendeeApi.js`) + attendee-type emails (`attendeeTypeEmailsApi.js`) + category emails (`categoryTypeEmailsApi.js`) + active badge status/create (`activeBadgeApi.js`, supports `all_without_active`) + bulk CSV upload + dry-run validate + upload history (`attendeeUploadApi.js`) |
| `domain/` | Pure helpers — WhatsApp preview, job timing, field groups, edit payload, exhibitor POC, attendee-type + category email parse, active badge summaries/flow |
| `hooks/` | List / search / filters / types / selection + WhatsApp / e-badge / SC / jobs / report / edit / active badge |
| `ui/` | Page composition, table, toolbar, modals, report panel, edit form |

## Key UI files

- `AttendeesPage.jsx` — composes hooks + tabs / list / tasks / modals
- `AttendeeTableRow.jsx` — name / contact / company / permissions / type / status cells
- `AttendeePermissionChips.jsx` — list chips; click opens that code on Event Settings → Scan Location Permission (`?tab=scan-location&panel=codes&permission=<id>`)
- `AttendeeTableRowMenu.jsx` — row ⋯ menu: Matchmaking, Re-create E-badge, Sync SC
- Matchmaking answers modal lives in `src/features/Matchmaking/ui/AttendeeMatchmakingAnswers.jsx` (Seeking and Offering each request their own `answer_for`)
- `AttendeeSelectionBar.jsx` — bulk actions for the selection: summary pill + Clear (`AttendeeSelectionSummary.jsx`), solid Email / WhatsApp, outlined Export / Send SC login / Create E-badge, `AttendeeSelectionMoreMenu.jsx` (Active Badge Check/Set), outlined Delete after a divider
- `AttendeesListView.jsx` — report panel, search, filter pills, selection bar, table, email drafts modal
- `AttendeeEmailDraftsModal.jsx` — Send Mail: Badge Email + category email toggles; View attendee-type drafts
- `AttendeesReportPanel.jsx` — collapsible badge counts by attendee type (ES/DB)
- `AttendeesReportCharts.jsx` — event total + vertical bar + pie charts
- `AttendeesModals.jsx` — detail / filter / WhatsApp / SC / e-badge / create / edit / CSV upload
- `AttendeeUploadModal.jsx` — pick CSV, dry-run validate (per-row errors/warnings, no attendees created), then upload for real; results rendered via shared `components/common/CsvUploadResultPanel.jsx`
- `UploadsTabs.jsx` / `AttendeeUploadHistoryPanel.jsx` — event Uploads page Attendees tab
- `EditAttendeeModal.jsx` — GET then full-body PATCH edit form
- `ContactChangeChoice.jsx` — on a SnapCard-linked attendee whose email/phone changed: same person (`contact_change: correct`) vs different person (`relink`)
- `AttendeeDetailModal.jsx` — exhibitor portal password reset enabled when `is_poc`; field values go through `formatDetailValue` so objects never render as React children
- `WhatsAppTemplatePreviewPane.jsx` — raw/preview pane (split from picker)

## Common edits

- Filters UI → `ui/AttendeeFilterDrawer.jsx` + `ui/AttendeePermissionFilter.jsx` + `ui/ScLinkStatusFilter.jsx` + `hooks/useAttendeeFilters.js` + `hooks/useAttendeeTypes.js`. Filter state is the list URL. `permission_ids`, `permission_codes` and `sc_link_status` are sent on `/attendees/search` with the same names.
- SnapCard link status (EA `sc_link_status`: linked / pending / needs_review / none) → `domain/scLinkStatus.js` (labels, hints, filter options) + `ui/ScLinkStatusPill.jsx` (row pill for pending / needs review) + `ui/ScLinkStatusFilter.jsx` (Filter drawer) + `ui/ActiveFilterPills.jsx` (chip text) + `domain/attendeeFieldGroups.js` (detail "SnapCard Link"). Pending = SnapCard was unreachable at create, EA links it in the background; needs review = EA could not link it (contact conflict or person already in the event).
- List attendee email drafts → `ui/AttendeeSelectionBar.jsx` + `hooks/useAttendeeTypeEmails.js` + `api/attendeeTypeEmailsApi.js`
- Send attendee emails → `ui/AttendeeEmailDraftsModal.jsx` (Badge Email + Categories Email) + `hooks/useCategoryTypeEmails.js` + `api/categoryTypeEmailsApi.js`
- Active badge status / create → `ui/ActiveBadgeToolbar.jsx` (preview/create all eligible) + `ui/AttendeeSelectionBar.jsx` (Check/Set selected) + `hooks/useActiveBadgeActions.js` + `api/activeBadgeApi.js` + `ui/ActiveBadgeResultModal.jsx`
- Attendees report → `ui/AttendeesReportPanel.jsx` + `ui/AttendeesReportCharts.jsx` + `hooks/useAttendeesReport.js` + `api/attendeesReportApi.js`
- Send SnapCard login (SC invite) → `ui/AttendeeSelectionBar.jsx` (Send SC login) + `ui/ScInviteControl.jsx` + `ui/ScInviteModal.jsx` + `hooks/useScInvite.js` + `api/scInviteApi.js` → `POST /evc/events/:eventId/reset-password/` `{ attendee_uuids | search_queries, is_resend_pw, send_mode }` (same as team dashboard `ResetSCPasswordModal`). "New only" = `is_resend_pw: false` (SC skips users already sent for this event, per channel); "Everyone" = `true` (new password for all). Only the email channel sets/sends a password; WhatsApp sends a fixed BLTM 2026 template. Badges without `evc_id` are skipped by EA.
- Meeting report PDF → `ui/AttendeeSelectionBar.jsx` (Meeting report) + `ui/MeetingReportControl.jsx` + `ui/MeetingReportModal.jsx` + `hooks/useMeetingReport.js` + `api/meetingReportApi.js`. Separate from Business cards. Dialog: **Download** (one attendee → `POST /events/:eventId/attendees/:reg_id/meetings/report/export/`; more, up to 50 → `POST /events/:eventId/attendees/meetings/report/export/` `{ reg_ids, cumulative, download: true }` → one combined PDF or a zip) or **Email** (same URL `{ reg_ids, cumulative, send_to_attendee, emails }`: each attendee their own PDF, addresses everyone's; none → your login email; logged, see Email log → Meeting reports). The PDF has confirmed meetings, agenda and pending requests; attendees with no meetings get a PDF saying so. Old body `{ reg_ids, cumulative }` (team dashboard) still emails the organizer, unlogged. "All matching a search" is disabled: EA can't apply our search.
- Business cards export → `ui/AttendeeSelectionBar.jsx` (Business cards) + `ui/CardExportControl.jsx` + `ui/CardExportModal.jsx` + `ui/CardExportFields.jsx` + `hooks/useCardExport.js` + `domain/cardExportRequest.js` + `api/cardExportApi.js`. Cards come from SnapCard via EA. Body `{ reg_ids: [...] | ['*'], formats: ['csv','xlsx'], start, end }` (dates `YYYY-MM-DD`, venue time, must be inside the event dates; empty = event date). Download → `POST /events/:eventId/attendees/cards/export/` returns one file or a zip, emails nobody. Email → `POST /events/:eventId/attendees/cards/email/` + `{ send_to_attendee, emails }`: each attendee gets only their own cards; `emails` get every attendee's file zipped; no emails and not to attendees → organizer login email. Attendees with no cards in range are skipped. Same reg-id selection rules as Meeting report.
- Email log → Attendees tab **Email log** (`?log_type=` cards | meetings → MessageBatch purpose `attendee_card_export` | `attendee_meeting_report`; `domain/emailLogStatus.js` `LOG_TYPES`) (`ui/AttendeesTabs.jsx`; the active tab is the `?tab=` URL param: `tasks`, `card-emails`, none = list). `ui/CardEmailLogPanel.jsx` + `ui/CardEmailBatchList.jsx` (one row per send: when, by, recipients, formats/range, sent/failed/waiting/no-cards counts, status) + `ui/CardEmailDeliveries.jsx` (one row per email: recipient, real address, whose cards, files, status + reason, time; filters All / Sent-delivered / Failed / Waiting) + `hooks/useCardEmailLog.js` (open send `?send=`, filter `?status=`, search `?q=` — email, name or reg ID, 2+ chars, sent as `search=` to the sends list (only sends with a match, `match_count` chip) and to the open send's emails; `ui/CardEmailLogSearch.jsx` debounces 400 ms; polls every 5 s while a send is queued/running) + `domain/emailLogStatus.js` + `api/emailLogApi.js`. EA tables: `common_services` MessageBatch / MessageDelivery (delivered/bounced come from the Mandrill webhook). Business cards dialog → after Email, **View email log** opens that send.
- Report email recipients (Business cards + Meeting report dialogs) → `ui/ReportRecipientPicker.jsx` (explicit choices: each selected attendee = only their own file; **Me** = your login address, from `user.email` or `user.username`; **Other people** = typed addresses) + `ui/ReportActionSummary.jsx` ("What will happen" box above the button; the button is disabled with the reason until the choice is valid) + `domain/reportRecipients.js` (`recipientFields` → `send_to_attendee` / `emails`; unknown own address + Me alone → no `emails`, EA falls back to the login email). Buttons name the action (`Download PDF`, `Download ZIP`, `Send 3 emails`).
- Delete selected attendees → `ui/AttendeeSelectionBar.jsx` (Delete button, page-selected rows only) + `hooks/useDeleteAttendees.js` + `ui/DeleteAttendeesModal.jsx` (type DELETE) + `api/attendeeApi.js` `deleteAttendees` → `DELETE /events/:eventId/attendees/` `{ users: [badge uuids] }` (same as team dashboard; EA refuses badges with linked meetings → modal then offers a Force delete checkbox that resends with `force_delete: true`; meetings are kept with that badge set to null; all-or-nothing)
- Edit attendee / badge → `ui/EditAttendeeModal.jsx` + `hooks/useEditAttendee.js` + `api/attendeeApi.js` + `domain/editAttendeeForm.js`
- Edit exhibitor POC login (ea.User email / name / phone) → `ui/EditPocLoginControl.jsx` + `hooks/usePocLogin.js` + `api/pocLoginApi.js` (GET/PATCH `/events/:id/coexhibitor/attendees/:badgeId/`); shown in `ui/AttendeeDetailModal.jsx` for POC badges only
- Change exhibitor POC → `ui/ChangeExhibitorPocControl.jsx` + `hooks/useChangeExhibitorPoc.js` + `ui/AttendeeSelectionBar.jsx` (single selected exhibitor; disabled when already POC) + `ui/AttendeeDetailModal.jsx` + `domain/exhibitorPoc.js`; list refreshes via `useAttendeeList.reload`
- Exhibitor portal password reset (POC) → `ui/AttendeeSelectionBar.jsx` (single selected POC) + `ui/AttendeeDetailModal.jsx` + `domain/exhibitorPoc.js`
- Table row actions → `ui/AttendeeTableRowMenu.jsx` (⋯ menu: Matchmaking, Re-create E-badge, Sync SC)
- WhatsApp send → `hooks/useWhatsAppSend.js` + `ui/WhatsAppSendModal.jsx`
- E-badge create/poll → `hooks/useEBadgeActions.js` + `hooks/useEBadgeJobs.js`
- Bulk attendee CSV upload / dry-run validate → `ui/AttendeeUploadModal.jsx` + `hooks/useAttendeeUpload.js` (thin wrapper over the shared `src/hooks/useCsvUploadFlow.js`) + `api/attendeeUploadApi.js`; triggered from `ui/AttendeesPageHeader.jsx` (Upload CSV button), rendered from `ui/AttendeesModals.jsx`. Create-flow only (no replicate/update by Reg ID in this UI). The company bulk-upload flow (`src/components/companies/CompanyUploadModal.jsx`) shares the same hook + `components/common/CsvUploadResultPanel.jsx`.
- Attendee export → `ui/AttendeeExportControl.jsx` (header Export button, rendered via `AttendeesPageHeader`'s `exportControl` prop) + `ui/AttendeeExportModal.jsx` (scope banner, format cards, result view) + `ui/AttendeeExportFieldPicker.jsx` (grouped checkboxes, presets) + `hooks/useAttendeeExport.js` + `domain/exportFields.js` (18 field keys, presets, saved prefs, `buildExportScope`) + `api/attendeeExportApi.js` → `POST /events/:eventId/user/export/` `{ fields, type, uuids | search_queries }`. Ticked rows win; otherwise every attendee matching the current search/filters. ≤50 rows return `download_link`; larger exports are emailed by EA. Field + format are remembered in localStorage.
- Event upload history (Attendees tab) → `src/pages/AttendeeUploads.jsx` + `ui/UploadsTabs.jsx` + `ui/AttendeeUploadHistoryPanel.jsx` + `hooks/useAttendeeUploadHistory.js` + `GET .../attendee/upload/report/`. Shared table: `src/components/uploadHistory/`.
