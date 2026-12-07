# Companies (EA)

Organizer company create/edit/detail helpers for the EA dashboard.

**Create:** `ui/CreateCompanyPage.jsx` → `/event/:id/companies/new`  
**Edit:** `ui/EditCompanyPage.jsx` → `/event/:id/companies/:companyId/edit`  
**Detail:** `ui/CompanyDetailsPage.jsx` → `/event/:id/companies/:companyId`  
**API:** multipart `FormData` + `Authorization: Token …` (no `/api` prefix)  
**Exhibitor CSV report:** `GET /events/:id/exhibitor/report/` — CSV download or email via `send_to_emails`  
**Exhibitor Engagement:** `GET /events/:id/exhibitor/engagement/` — parent-exhibitor totals + activation funnel (`?refresh=true` to recompute); JSON includes logged-in POC counts (parents + co-exhibitors); CSV download (`?format=csv`) or email (`?send_to_emails=`) with optional `completed=yes|no`, `include_matchmaking_questions`, and `include_login_info`  
**Company upload history:** `GET /events/:id/company/upload/` — paginated `{total, results[]}` on `/event/:id/uploads?tab=companies`

## Layout

| Path | Owns |
|------|------|
| `api/companyApi.js` | GET company list (`sort_by`/`sort_order`), GET/POST/PATCH company, filter options, exhibitor overview, checklist remind POST, POC password reset, bulk lock/feature |
| `api/companyUploadApi.js` | GET company CSV upload history (`sort_by`/`sort_order`/`upload_type`/`page`/`page_size`) |
| `api/exhibitorReportApi.js` | GET parent-exhibitor report: CSV blob or email JSON |
| `api/exhibitorEngagementApi.js` | GET funnel (`refresh=true` skips cache); CSV blob (`format=csv`); email JSON (`send_to_emails`) |
| `domain/exhibitorEngagement.js` | Normalize steps + by_type + logged-in POC counts; exhibitor_count; 401/403/404/500 copy |
| `domain/exhibitorEngagementQuery.js` | `refresh`, `format=csv`, `send_to_emails`, `completed=yes|no` (omit = all), `include_matchmaking_questions`, `include_login_info` |
| `hooks/useExhibitorEngagementReport.js` | Download blob or email JSON; 401 logs out |
| `api/checklistReminderApi.js` | Reminder settings GET/PATCH + reminder log list + progress poll + exhibitor status list + per-company reminder history |
| `domain/exhibitorReportDownload.js` | Filename (`Event-{id}-ExhibitorReport.csv`) + blob save |
| `domain/exhibitorReportQuery.js` | `company_ids` + `send_to_emails` query (omit empty) |
| `domain/parseExhibitorReportError.js` | 400 payload; 401/403/404/500 copy |
| `hooks/useExhibitorReport.js` | Download blob or email JSON; 401 logs out |
| `hooks/useExhibitorEngagement.js` | Load cached funnel; `refresh()` sends `refresh=true` |
| `ui/ExhibitorEngagementReportButton.jsx` | Engagement report button + modal |
| `ui/ExhibitorEngagementReportModal.jsx` | Email / download CSV + completion filter + questions + login-info toggles |
| `ui/ExhibitorEngagementReportPanes.jsx` | Always-included summary, questions/login toggles (On/Off), completion filter, download pane |
| `ui/DownloadExhibitorReportButton.jsx` | Standalone CSV report button + modal |
| `ui/CompaniesReportsMenu.jsx` | Header Reports: Company Report metrics + email/download CSV + link to the Reports tab |
| `ui/CompanyReportsTab.jsx` | Reports tab: summary strip, list + detail, URL `report_id` / `run` |
| `ui/CompanyReportList.jsx` / `CompanyReportDetail.jsx` / `CompanyReportSampleTable.jsx` / `CompanyReportBadges.jsx` | Catalog list, detail facts, sample table, delivery chips |
| `ui/CompanyReportRunner.jsx` | Opens the right dialog per report id |
| `ui/CompanyQuickReportModal.jsx` + `OrderStatusPicker.jsx` | Company export download; invitee / AR orders email (+ status chips) |
| `domain/companyReportCatalog.js` + `companyReportSamples.js` + `orderStatusOptions.js` | Report definitions, sample rows, AR statuses |
| `api/companyReportsApi.js` + `hooks/useCompanyReportAction.js` | Company export / invitee / AR orders calls; busy, success, error, 401 logout |
| `ui/CompanyReportModal.jsx` | Modal shell for company totals / handover / coupons / badges (title is the only heading) |
| `src/components/companies/CompanyComprehensiveReportPanel.jsx` | Report body: parent ID filter + metrics fetch |
| `src/components/companies/CompanyReportMetricRow.jsx` | Metric row copy (`396 coupons`, progress caption) |
| `ui/ExhibitorReportModal.jsx` | Modal shell: Email Report / Download CSV tabs |
| `ui/ExhibitorReportModalPanes.jsx` | Email, Download, SelectedBadge, Feedback panes |
| `domain/checklistStatusFilters.js` | Exhibitor status filters ↔ URL (`cs_*`, `cs_page`), API query, summary chips |
| `domain/checklistStatusRows.js` | Parse status rows / summary / history; reason text; pending-step chip label + tone |
| `domain/checklistReminderHelpers.js` | Defaults, offsets, sent_status labels, progress %, `steps[]` / `step_ids`; sent_at via `formatDateTime` |
| `domain/buildCompanyFormData.js` | Create → multipart |
| `domain/buildCompanyPatchFormData.js` | Edit → changed fields only (+ `company_name`) |
| `domain/companyFromApi.js` | GET response → form state |
| `domain/parseCompanyError.js` | 400 ERROR / field errors |
| `domain/companyBulkActionPayload.js` | Lock/feature bulk PATCH body (`single`/`multiple`/`all`) |
| `domain/companyListSort.js` | List `sort_by` fields, defaults (`space`/`desc`), header mapping |
| `domain/exhibitorListFilters.js` | List filter keys + URL parse/apply + applied-filter chips |
| `hooks/useCompanyBulkAction.js` | PATCH bulk-action + success/error |
| `hooks/useExhibitorList.js` | Paginated list fetch + search/filters/sort URL state |
| `domain/formatCompanySearchLabel.js` | Parent search display |
| `domain/extractMatchmakingProductOptions.js` | Product option names from matchmaking `question_type=product` |
| `domain/buildAttendeePrefillFromCompany.js` | Prefill create-attendee from company detail |
| `domain/formatStallDetail.js` | Format stall_detail / contractor / requirements |
| `domain/parseHandoverDetails.js` | Normalize handover JSON (object or string) |
| `domain/companyFormDefaults.js` | Empty form + validation |
| `domain/sponsorRank.js` | Positive integer `sponsor_rank` (edit + list highlight) |
| `domain/companyBoost.js` | `boost_scope` text <-> list helpers and the list chip label |
| `domain/setupChecklistHelpers.js` | Step sort, urgency chips, portal_route → organizer path |
| `hooks/useCreateCompany.js` | Create form submit |
| `hooks/useEditCompany.js` | Load + patch submit |
| `hooks/useCompanyCountries.js` | Country keys from filter options |
| `hooks/useMatchmakingProductOptions.js` | Matchmaking product question options for edit |
| `hooks/useCompanyUploadHistory.js` | Paginated company CSV upload history for the Uploads page |
| `ui/CompanyUploadHistoryPanel.jsx` | Uploads page Companies tab — same table as attendee history |
| `hooks/useSetupChecklistRemind.js` | POST remind + poll progress until completed/failed |
| `hooks/useChecklistReminderList.js` | Paginated reminder log |
| `hooks/useChecklistReminderSettings.js` | Load/save reminder settings (+ read-only `reminder_template`) |
| `hooks/useChecklistStatusList.js` | Exhibitor status page (keeps last page while reloading; 401 → logout, 403 → denied) |
| `hooks/useCompanyReminderHistory.js` | One company's reminder history |
| `ui/CompaniesPage.jsx` | Exhibitors / product matchmaking / AR / engagement tabs |
| `ui/CompaniesPagePanels.jsx` | Tab body: list, upload status, reminder, AR, matchmaking, engagement |
| `ui/CompaniesPageHeader.jsx` | Title; Add company (primary); Upload CSV + Reports (secondary) |
| `ui/ExhibitorListToolbar.jsx` | Find: search, Filter, Sort (one control) immediately above the table |
| `ui/ExhibitorFilterChips.jsx` | Applied list filters as dismissible chips |
| `ui/ExhibitorListActionsBar.jsx` | Same-row "N selected · Clear selection" + Actions menu |
| `ui/ExhibitorListActionsMenu.jsx` | Actions: Checklist / Selected / All parent exhibitors |
| `ui/ExhibitorListActionDialogs.jsx` | Confirm dialogs for list Actions |
| `ui/ExhibitorListRowMenu.jsx` | Row ⋯ menu: view, edit, reset, lock, feature |
| `ui/ExhibitorRowActionHost.jsx` | Row ⋯ confirm dialogs |
| `ui/CompaniesPageTabs.jsx` | Main tabs + exhibitor / AR sub-views |
| `ui/ExhibitorEngagementTab.jsx` | Engagement dashboard: summary + funnel + engagement report |
| `ui/ExhibitorEngagementSummary.jsx` | Title, cache/live badge, refresh, Engagement report, totals |
| `ui/ExhibitorEngagementStatCards.jsx` | Total exhibitors + logged-in POCs (parent / co-exhibitor split) |
| `ui/ActivationFunnel.jsx` | Four-column vertical fill funnel |
| `ui/ActivationFunnelStep.jsx` | Step: label, `11/274 exhibitors`, vertical % bar |
| `ui/InviteTypeBreakdown.jsx` | by_type cards: Invites sent + Registered/Accepted N/A |
| `ui/ExhibitorEngagementSkeleton.jsx` | Engagement loading skeleton |
| `ui/ExhibitorListSortControls.jsx` | One Sort control: `Sort: Stall ↓` |
| `ui/ExhibitorFilterDrawer.jsx` | List filter drawer shell |
| `ui/ExhibitorFilterFields.jsx` | List filter fields |
| `ui/CreateCompanyPage.jsx` | Full-page create |
| `ui/EditCompanyPage.jsx` | Full-page edit |
| `ui/CompanyDetailsPage.jsx` | Detail compose (header → setup → cards → stall/catalog → tabs) |
| `ui/CompanyDetailsHeader.jsx` | Back + identity + Edit / View Orders |
| `ui/CompanyDetailsInfoGrid.jsx` | Overview / Badge / Contact / System (company detail API) |
| `ui/CompanyHandoverDetails.jsx` | Handover contact + signature image (copy URL) |
| `ui/CompanyStallDetailsCard.jsx` | Detail: stall + water coupon + category/products |
| `ui/CompanyDetailsLowerSection.jsx` | Co-exhibitors + matchmaking tabs |
| `ui/SetupProgressSection.jsx` | Setup Progress card (Overview API only) |
| `ui/SetupProgressStep.jsx` | Checklist step row + Open / Remind |
| `ui/SetupProgressSkeleton.jsx` | Setup Progress loading skeleton |
| `ui/ChecklistReminderTab.jsx` | Exhibitor status (default) + reminder log + settings |
| `ui/ChecklistStatusView.jsx` | Exhibitor status: summary chips, filters, remind selected, table, history drawer |
| `ui/ChecklistStatusSummary.jsx` | Totals + clickable filter chips |
| `ui/ChecklistStatusFilterBar.jsx` | Search + dropdown filters + sort |
| `ui/ChecklistStatusRemindBar.jsx` | Remind selected companies (type-"send" confirm for >1) |
| `ui/ChecklistStatusTable.jsx` / `ui/ChecklistStatusRow.jsx` | Company / POC / progress / pending steps / reminders / last status |
| `ui/PendingStepChips.jsx` | Pending steps as chips (overdue red, due soon amber) |
| `ui/ReminderStatusChip.jsx` | sent / failed / skipped / pending chip |
| `ui/CompanyReminderHistoryDrawer.jsx` / `ui/CompanyReminderHistoryList.jsx` | Per-company reminder history |
| `ui/CompanyRemindersCard.jsx` | Company detail: collapsible reminder history |
| `ui/ChecklistReminderTemplateStatus.jsx` | Settings: reminder template status + create/edit link; empty portal URL warning |
| `ui/ExhibitorsListPanel.jsx` | Find toolbar + Actions + table (selection lifted to CompaniesPage) |
| `domain/exhibitorPasswordResetPayload.js` | Single POC reset body (`badge_id` / `company_id` only) |
| `hooks/useExhibitorPasswordReset.js` | POST exhibitor POC password reset |
| `ui/ExhibitorPasswordResetControl.jsx` | Confirm + reset button (list + attendee detail) |
| `ui/ConfirmExhibitorPasswordResetModal.jsx` | Confirm POC password reset |
| `ui/ExhibitorRemindBar.jsx` | Remind all incomplete / remind selected (no step_id) + single-select POC reset |
| `ui/ExhibitorBulkActionBar.jsx` | List: lock menu + feature/rank selected |
| `ui/ExhibitorLockMenu.jsx` | One Lock dropdown: selected vs all parents |
| `ui/ConfirmCompanyLockModal.jsx` | Confirm lock/unlock; type `lock`/`unlock` for multiple or all |
| `ui/FeatureCompanyModal.jsx` | Per-company `is_featured` + `featured_rank` (unfeatured rank is 0) |
| `ui/CompanyLockFeatureControls.jsx` | Detail: lock/unlock this parent + feature/rank |
| `ui/RemindSendProgress.jsx` | Poll progress bar (percentage / counts) |
| `ui/ConfirmRemindSendModal.jsx` | Type `send` to confirm bulk remind (all or multi) |
| `ui/ExhibitorListTable.jsx` | Exhibitor table with selection + sortable Company / Details / Stall |
| `ui/ExhibitorListRow.jsx` | Single exhibitor row (Details: OBF + space number) |
| `hooks/useExhibitorListSelection.js` | Page multi-select for remind |
| `ui/ChecklistReminderFilters.jsx` | Reminder log filters (status, trigger, dates) |
| `ui/ChecklistReminderTable.jsx` | Batch reminder log table (expand for companies) |
| `ui/ChecklistReminderCompanies.jsx` | Per-company addl_data (`steps[]`) dump |
| `ui/ChecklistReminderSettingsForm.jsx` | Enable / portal URL / offsets |
| `ui/CreateCompanyButton.jsx` | Navigates to create page |
| `ui/CreateCompanyBasicsFields.jsx` | Shared basics (create + edit) |
| `ui/CreateCompanyProfileFields.jsx` | Shared profile (create includes category/logo) |
| `ui/CompanyLogoFields.jsx` | Logo upload / remove; opens shared image editor (`EDITOR_PRESETS.logo`) |
| `ui/CompanyCategoryProductsSection.jsx` | Edit: category then products |
| `ui/CompanyProductSelectFields.jsx` | Edit: multi-select + setup Product question CTA |
| `ui/ProductMatchmakingPanel.jsx` | Exhibitors → Product Matchmaking (grouped listing / create) |
| `ui/SponsorRankField.jsx` | Sponsored company rank at the top of edit |
| `ui/BoostRankField.jsx` | Boost rank + boost scope: selected pills (removable), product chips, category chips (NTO/STB/INTL/NTL) and add-your-own |
| `ui/EditCompanyLimitsFields.jsx` | Limits / status (edit only) |
| `ui/ParentCompanySearch.jsx` | Parent exhibitor typeahead |

## Company Detail data ownership

| UI | Source |
|----|--------|
| Header, Overview, Badge, Contact, System | Company detail API (`eventService.getCompanyDetails`) |
| Setup Progress | `GET /exhibitor/events/:id/overview/?company_id=` only |

- Hide Setup Progress when `setup_checklist.visible === false`
- Soft-fail Overview (page stays usable)
- Organizer always passes `company_id`
- Checklist is **collapsed by default** (progress strip + next hint); expand for steps or use header **Exhibitor portal checklist** (next to View Orders)

## Checklist Reminder (Exhibitors sub-view)

- Route: `/event/:id/companies?exh_view=checklist_reminder` (`cr_view` absent = Exhibitor status, `list` = log, `settings`)
- Exhibitor status: `GET /events/:id/exhibitor/setup-checklist/companies/` (filters `checklist, overdue, reminded, last_status, has_poc, role, search, sort_by, sort_order`, paginated, `summary` over the whole event). URL keys `cs_*` + `cs_page`; cleared when leaving the view
- History: `GET /events/:id/exhibitor/setup-checklist/companies/:company_id/reminders/` (drawer on status rows + card on company detail)
- Reminders go to the company POC only; external-link steps never count; an event needs its own active `exhibitor_setup_checklist_reminder` template or nothing is sent
- Send: `POST .../setup-checklist/remind/` → if `async` + `log_id`, poll `GET .../reminders/{log_id}/` every ~2.5s until `completed`/`failed`
- Log: `GET /events/:id/exhibitor/setup-checklist/reminders/` (batch rows + `addl_data`)
- Settings: `GET|PATCH /events/:id/exhibitor-setup-checklist/` (no steps)

## Exhibitor POC password reset

- `POST /events/:id/exhibitor/password/reset/` with `badge_id` and/or `company_id` (no `email` / `bulk_email` yet)
- Exhibitors list: **Reset exhibitor POC password** enabled when exactly one company is selected
- Attendee detail: **Reset exhibitor portal password** shown for exhibitors, enabled when `is_poc`

## Bulk lock / feature

- `PATCH /events/:id/companies/bulk-action/`
- `operation_type`: `lock_company` | `feature_company`
- `selection`: `single` (1 id) | `multiple` (2+) | `all` (`lock_company` only, parent exhibitors)
- Lock and Feature / rank are disabled if any co-exhibitor is selected
- Feature: `is_featured: false` always sends `featured_rank: 0`
- List bar + company detail both use this endpoint
- List lock UX is one **Lock parent exhibitors** menu (selected vs all parents)
- Multiple or all lock/unlock: AWS type-to-confirm (`lock` / `unlock`); single is a click confirm

## Edit rules

- PATCH sends only changed fields; **`company_name` always included**.
- Nested `product` / `link` sent as `JSON.stringify(...)`.
- Booleans as `"true"` / `"false"`.
- Logo: new file → upload; remove checkbox → empty `company_logo`; unchanged → omit field.
- `sponsor_rank`: optional positive whole number at the top of edit (Sponsored company). Blank clears it. `0`, negatives, and decimals are rejected.
- `boost_rank` / `boost_scope`: boost a company to the top of the exhibitor list API. Rank is a positive whole number (blank clears). Scope is a list of products/categories shown as pills (empty = every listing); sent as a JSON list because product names can contain commas. Both are sent only when changed.

## Exhibitor list sort

- `GET /evc/events/:id/company_list/?sort_by=&sort_order=`
- Fields: `company_slug`, `obf_number`, `space` (as `space_num`), `space_num`, `obf_number_numeric`, `obf_number_alphabet` (as `company_slug`), `featured_rank`
- Defaults: `space` / `desc`. Invalid `sort_by` → 404
- Ignored when `q` is set (relevance) or `is_featured=true` with no `q` (rank then name)
- Find bar (search + Filter + Sort) sits immediately above the table; Sort is one control (`Sort: Stall ↓`); column headers still sort Company / Details / Stall with an indicator only on the active column
- Product filter: multi-select chips in the Filter drawer (options = event's matchmaking Product question). Sent as one `product=` param per value (names can contain commas); a company matches if it has any selected product. Kept in the URL as repeated `product=`.
- Boosted filter: `boosted=true` lists only companies with a `boost_rank` (ordered by rank); `false` lists the rest.
- Applied filters show as dismissible chips; Filter (N) opens the existing drawer
- Operational actions live in **Actions** (grouped Checklist / Selected / All parent exhibitors) with confirmation; **N selected · Clear selection** on the same row as Actions when rows are checked
- Row **⋯** menu: view, edit, reset POC password, lock/unlock parent, feature/rank
- Details column shows OBF, space (number), and sales person
- Products column (after Category) shows the company's products as small pills (first 3, then "+N more"; hover for all)
- A positive integer `sponsor_rank` paints the row yellow and shows a Sponsor #N chip. A positive `boost_rank` shows a blue Boost #N chip (with the scope when set). `0`, blank, and non-integers stay the usual exhibitor / co-exhibitor colors

## Exhibitor Engagement

- Route: `/event/:id/companies?tab=exhibitor_engagement`
- `GET /events/:id/exhibitor/engagement/` — parent exhibitors only for the funnel; logged-in POC counts include co-exhibitors
- Cached ~5 minutes; **Refresh** sends `refresh=true` to recompute and recache
- Funnel count prefers `exhibitor_count` when present; else `count`
- `percentage` is of total_exhibitors; steps are independent (open funnel)
- UI: title + total exhibitors + **logged-in POCs** (with parent / co-exhibitor split) + **Engagement report**; four vertical % bars; `by_type` cards with Invites sent + Registered/Accepted as N/A
- Registered / accepted values stay N/A until API sends them
- 401 → sign in again; 403 organizer; 404 event not found; 500 retry

### Engagement report CSV

- Same endpoint as the funnel. Download: `format=csv` (required) + optional `completed=yes|no` (omit = all rows) + `include_matchmaking_questions=true|false` (default true) + `include_login_info=true|false` (default false). `Accept: text/csv`. Filename from Content-Disposition (`exhibitor-engagement_{eventId}_YYYY-MM-DD_HHMMSS_IST.csv`)
- Email: `send_to_emails` (required) + the same optional params. Always JSON even if CSV Accept is sent; do **not** send `format=csv` on email. 200 means queued, not delivered
- `completed` is case-insensitive (`yes` / `no` / omit). Invalid → 400
- Rows: parent and co-exhibitors. Columns: identity, parent flag, contact, optional POC login columns, salesperson, matchmaking completed, team members, invite counts, then optional portal question columns (header = question title; cell = selected option names, else text answer)
- `include_login_info=true` inserts `POC Logged In` (Yes/No) and `POC First Login` after Registered Email
- Completed is Yes only when every portal question is answered; no portal questions → every row No
- Reuses exhibitor-report email chips + blob save helpers

## Reports tab (`?tab=reports`)

- Last Companies tab (sidebar Companies → Reports). Lists every company report grouped by category with a summary,
  "use it when", row unit, scope, delivery chips and **made-up sample rows** (`domain/companyReportSamples.js`, never event data).
- URL: `report_id=<id>` selects a report, `run=1` opens its dialog (both survive refresh; cleared when leaving the tab).
- Catalog (`domain/companyReportCatalog.js`): `company_metrics` (on screen), `exhibitor_csv`, `company_export`,
  `engagement_csv`, `invitee_report`, `contractor_report`, `ar_orders`. `CompanyReportRunner` opens the existing modal for the first, second and
  fourth; `CompanyQuickReportModal` handles the rest.
- `GET /events/:id/company/export/` — CSV of every company (parents + co-exhibitors); filename from Content-Disposition (`Company-Directory_{Event}_{id}_{time}_IST.csv`). `?send_to_emails=a,b` → emailed in the background, JSON message (`emailCompanyExport`).
- `GET /events/:id/contractor-report/` — CSV, one row per parent exhibitor with a contractor (company id / name / OBF,
  contractor details, `Contractor Bands`); `?send_to_emails=` emails it (JSON message). Download + email in `CompanyQuickReportModal`.
- `GET /events/:id/invitee-report/?list_columns=true` → `{ columns: [{ key, label, group, description }], default_columns }`
  (no email). `useInviteeReportColumns` (in `hooks/useCompanyReportAction.js`) loads it; every column starts ticked and the
  browser remembers the **unticked** keys per event (`localStorage` `invitee_report_unticked:<eventId>`), so new invite
  forms start ticked. `InviteeColumnPicker` (in `ui/OrderStatusPicker.jsx`) shows them grouped.
- `GET /events/:id/invitee-report/?send_to_emails=&columns=k1,k2` — email only (400 without emails or with unknown /
  empty columns); JSON message, queued. EA outputs ticked columns in its own fixed order. If `list_columns` isn't
  supported (older EA) the report is sent without `columns` (every column). `Invitee Count` = Trade Visitor; other form
  counts live on the parent exhibitor, so co-exhibitor rows show 0 there.
- `GET /admin/events/:id/additional-requirements/orders/report/?status=&send_to_emails=` — always send emails: without them
  EA mails the signed-in user. Status chips default to paid + pay_later.

## Exhibitor CSV report

- `GET /events/:id/exhibitor/report/` — **parent exhibitors only** (co-exhibitors are counts on the parent row)
- Download: no `send_to_emails`; optional `company_ids` (comma-separated); `Accept: text/csv`; save `Event-{eventId}-ExhibitorReport.csv`
- Email: `send_to_emails` (required, not `emails` / `sent_to_emails`) + optional `company_ids`; `Accept: application/json`; toast “Report will be emailed shortly”
- Header **Reports** opens a menu: **Exhibitor totals** (handover, water coupons, print badges), **Exhibitor setup & badge usage CSV** and a link to the Reports tab
- If table rows are selected, modal shows "Download/Email selected" alongside "Download/Email all"
- Selection is lifted to CompaniesPage so header + list both have access
- 400 → payload message; 401 login; 403 organizer; 404 event not found; 500 retry

## Wired from

- `src/pages/Companies.jsx` — re-export of `ui/CompaniesPage.jsx`
- `src/pages/CompanyDetails.jsx` — thin re-export of `CompanyDetailsPage`
- `src/pages/CreateCompany.jsx` / `EditCompany.jsx` — thin re-exports
- `src/pages/AttendeeUploads.jsx` — Uploads page Companies tab (`?tab=companies`) via `ui/CompanyUploadHistoryPanel.jsx`
