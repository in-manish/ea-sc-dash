# AI Index — EA SC Dash

React organizer dashboard for event operations (attendees, companies, agenda, etc.).

**Canonical project map** (with `AI_FILE_MAP.yaml`). Do not add a third map file.

**How to use (mandatory):** Consult this index and `AI_FILE_MAP.yaml` *before* exploring the repo. Open the listed feature/task files. After you add, move, or rename modules/files, update this index, the YAML map, and `src/features/<Feature>/README.md` in the same change. Skill: `.agents/skills/project-map/SKILL.md`.

## Entry points

- `src/App.jsx` — routes; bare host (no `/ea`|`/sc`) resumes an existing token
- `src/layouts/EventLayout.jsx` — event shell / nav
- `src/services/` — HTTP clients
- `src/utils/formatDateTime.js` — dashboard dates (`en-IN`, `Asia/Kolkata`)
- `src/contexts/authSession.js` — token restore, last path, landing URL
- `src/contexts/useCrossTabAuthSync.js` — logout in one tab signs out the others
- `src/components/alert/` — themed app alert/confirm (`useAlert`)
- `src/components/imageEditor/` — reusable crop/resize/web-optimize modal for any image upload (`useImageEditor` + `ImageEditorProvider`)

## Feature map

| Feature | Path | Notes |
|---------|------|-------|
| AdditionalRequirements | `src/features/AdditionalRequirements/` | AR order organizer actions: verify offline payment modal (used by `src/pages/AdditionalRequirementsOrders.jsx`) |
| Agenda | `src/features/Agenda/` | List + flat edit for speakers/moderators |
| Attendees | `src/features/Attendees/` | List, create, edit badge, WhatsApp, email drafts, e-badge, report, bulk CSV upload + dry-run validator, event upload history (Attendees tab) |
| Companies | `src/features/Companies/` | EA list (sort) + create/edit/detail + portal checklist + reminder tab + exhibitor CSV report + engagement funnel + engagement report CSV + company CSV upload history (Uploads page Companies tab) + Reports tab (catalog of all company reports) |
| ManageUsers | `src/features/ManageUsers/` | Staff users / permissions; contact from SnapCard; link status + "Link to SnapCard" by email / phone (`ui/SnapCardLink.jsx`) |
| ScManageUsers | `src/features/ScManageUsers/` | SC admin users + saved cards |
| ScAuth / Profile | `src/features/ScAuth/`, `src/features/ScProfile/` | SC ADMIN login gate + profile |
| SnapCardLogin | `src/features/SnapCardLogin/`, `src/pages/LoginSnapCard.jsx` | EA organizer / staff login with SnapCard (OTP → EA session token, single sign-in) |
| ScEmailTemplates | `src/features/ScEmailTemplates/` | SC admin list; EA-like manage/edit modal |
| WhatsApp | `src/features/WhatsApp/` | Communication WhatsApp templates: archive (not delete), Active/Archived list |
| EaEmail | `src/components/email/` | Communication Email: category + templates; browse HTML into body |
| EmailCampaigns | `src/features/EmailCampaigns/` | History/Scheduled tab; row click or hover View details; hover View recipients; recipient hover View attendee |
| Matchmaking | `src/features/Matchmaking/` | GET 404 = create/copy; 200 = editor only; tabs `?tab=questions|exhibitor|mapping|backfill` |
| MeetingStats | `src/features/MeetingStats/` | Organizer meeting stats by event × attendee type (GET) + email CSV (POST) |
| MeetingAttendees | `src/features/MeetingAttendees/` | Meetings → Meeting Attendees tab (`?tab=attendees`): attendees with pending / confirmed meeting counts, select people or all matching, send email from templates (one per attendee type) |
| Ratings | `src/features/Ratings/` | Meetings → Ratings tab (`?tab=ratings&type=`): rating types, scale values (label/colour), feedback options. Setup only; results endpoints need an SnapCard `EA-TOKEN` |
| SponsorPromo | `src/features/SponsorPromo/` | Communication → Promo Codes tab (`?tab=promo`): sponsor pools, CSV code import, `{{slug.promotional_code}}` email token |
| Visiq | `src/features/Visiq/` | Tenant subscriber CRM: list/detail + CSV/Excel import jobs |
| AiPresets | `src/features/AiPresets/` | Organizer AI system prompt presets; matchmaking `mm_seeking_mapper` catalog preview at `/event/:id/ai/preview` |
| ChatReminder | `src/features/ChatReminder/` | Unread meeting-chat reminder control panel: settings, status, schedule, emergency stop, dry run/send, activity (Settings → Chat Reminder) |
| ScanLocations | `src/features/ScanLocations/` | Event Settings tab: scan locations, permission codes, a SurveyJS mapping sub-tab (SurveyJS options to permissions, backfill, ledger) and a Metrics sub-tab (holders per permission, scans per location, 10 min server cache + Refresh data); list chips open `?permission=` |

## Common tasks → files

| Task | Start here |
|------|------------|
| Event settings / theme color | `src/pages/event-settings/ThemeColorCodeField.jsx` (`theme_color_code`) |
| Event settings / attendee page sponsor | `src/pages/event-settings/AttendeePageSponsorSection.jsx` + `domain/attendeePageSponsorDetail.js` (`attendee_page_sponsor_detail`: title, background_image, website + any other keys as JSON; Attendees tab) |
| Event settings / support email | `src/pages/event-settings/CommunicationSettings.jsx` (`support_email`) |
| Event settings / sender profile pic | `src/pages/event-settings/SenderDefaultProfilePicField.jsx` (`sender_default_profile_pic`) |
| Event settings / branding images | `src/pages/event-settings/EventBrandingImages.jsx` + `EventImageUploadField.jsx` (`/event/:id/settings?tab=images`); size/dimensions + green **Web optimized** chip; **Edit image** opens the crop modal on the current file/URL; `domain/eventImageFields.js` (`meta_logo` first, then `logo`, `logo2`, …) `editorConfig` |
| Reusable crop/resize/web-optimize image upload | `src/components/imageEditor/` (`useImageEditor` + `ImageEditorModal`) — independent crop, compression slider, target KB, dimensions, web/mobile hints, live preview |
| Edit attendee / badge (linked: SnapCard account section with its own save → `sc-account/`; Remove SnapCard Account) | `src/features/Attendees/ui/EditAttendeeModal.jsx` + `ui/ScAccountSection.jsx` + `hooks/useScAccountEdit.js` + `ui/ScAccountRemoveButton.jsx` + `hooks/useEditAttendee.js` + `api/attendeeApi.js` + `domain/editAttendeeForm.js` |
| Attendee SnapCard link status (pending / needs review pill, filter, detail) | `src/features/Attendees/domain/scLinkStatus.js` + `ui/ScLinkStatusPill.jsx` + `ui/ScLinkStatusFilter.jsx` (EA `sc_link_status` on `/attendees/search`) |
| Send SnapCard login (SC invite / reset password) | `ui/ScInviteControl.jsx` + `ui/ScInviteModal.jsx` + `hooks/useScInvite.js` + `api/scInviteApi.js` (`POST /evc/events/:id/reset-password/`) |
| Attendee meeting report PDF (selection bar: download or email, logged) | `ui/MeetingReportControl.jsx` + `ui/MeetingReportModal.jsx` + `hooks/useMeetingReport.js` + `api/meetingReportApi.js` (`POST /events/:id/attendees/:reg_id/meetings/report/export/` one PDF; `POST /events/:id/attendees/meetings/report/export/` with `download` or `send_to_attendee`/`emails`) |
| Attendee business cards export (selection bar) | `ui/CardExportControl.jsx` + `ui/CardExportModal.jsx` + `ui/CardExportFields.jsx` + `hooks/useCardExport.js` + `domain/cardExportRequest.js` + `api/cardExportApi.js` (`POST /events/:id/attendees/cards/export/` download; `POST /events/:id/attendees/cards/email/` email) |
| Email log: business cards + meeting reports (Attendees tab `?tab=card-emails&log_type=cards|meetings&send=<id>&status=&log_search=`) | `ui/CardEmailLogPanel.jsx` + `ui/CardEmailLogSearch.jsx` (search email / name / reg ID → `search=` on both endpoints) + `ui/CardEmailBatchList.jsx` + `ui/CardEmailDeliveries.jsx` + `hooks/useCardEmailLog.js` + `domain/emailLogStatus.js` + `api/emailLogApi.js` (`GET /events/:id/email-logs/batches/?purpose=attendee_card_export`, `GET /events/:id/email-logs/batches/:batchId/deliveries/?status=`) |
| Delete selected attendees | `ui/AttendeeSelectionBar.jsx` + `hooks/useDeleteAttendees.js` + `ui/DeleteAttendeesModal.jsx` + `api/attendeeApi.js` (`DELETE /events/:id/attendees/`, `users` = badge uuids) |
| Attendee detail modal | `ui/AttendeeDetailModal.jsx` + `domain/attendeeFieldGroups.js` (`formatDetailValue` — objects never as React children) |
| Scan location permissions | `src/features/ScanLocations/ui/ScanLocationsPage.jsx` (`/event/:id/settings?tab=scan-location&panel=locations`, `panel=codes` or `panel=metrics`) |
| SurveyJS option mapping / backfill / ledger | `src/features/ScanLocations/ui/ServiceMappingPanel.jsx` + `ui/ServiceMappingBoard.jsx` + `hooks/useServiceOptions.js` + `api/permissionSourcesApi.js` + `api/otmPermissionsApi.js` (`?panel=service`; extra query; purchases walk `page`/`size`) |
| Permission / scan metrics | `src/features/ScanLocations/ui/PermissionMetricsPanel.jsx` + `hooks/usePermissionMetrics.js` + `api/permissionMetricsApi.js` (`refresh_cache=true` rebuilds the server cache) |
| Attendee list row actions | `src/features/Attendees/ui/AttendeeTableRowMenu.jsx` + `AttendeeTableRow.jsx` |
| Attendee type email / SMS drafts | `src/pages/AttendeeTypes.jsx` + `EmailInvitationDraft.jsx` + `BadgeEmailVariablesRail.jsx` (badge tokens, `tv_referral_link` / `{title_slug}_referral_link`, calendar hrefs) |
| List attendee type email drafts | `ui/AttendeeSelectionBar.jsx` + `hooks/useAttendeeTypeEmails.js` + `api/attendeeTypeEmailsApi.js` |
| Send attendee emails | `ui/AttendeeEmailDraftsModal.jsx` (Badge Email + Categories Email toggles) + `hooks/useAttendeeTypeEmails.js` + `hooks/useCategoryTypeEmails.js` |
| Active badge status / create | `ui/ActiveBadgeToolbar.jsx` + `hooks/useActiveBadgeActions.js` + `api/activeBadgeApi.js` |
| Bulk attendee CSV upload + dry-run validate | `ui/AttendeeUploadModal.jsx` + `ui/AttendeeUploadRowIssues.jsx` + `hooks/useAttendeeUpload.js` + `api/attendeeUploadApi.js` (create-flow only, no replicate/update by Reg ID) |
| Attendee export (field picker, CSV/XLSX/PDF) | `ui/AttendeeExportControl.jsx` + `ui/AttendeeExportModal.jsx` + `ui/AttendeeExportFieldPicker.jsx` + `hooks/useAttendeeExport.js` + `domain/exportFields.js` + `api/attendeeExportApi.js` (header Export button + selection-bar Export; ticked rows or all current matches) |
| Attendee selection bar layout | `ui/AttendeeSelectionBar.jsx` + `ui/AttendeeSelectionSummary.jsx` (count pill, select-all-matching, Clear) + `ui/AttendeeSelectionMoreMenu.jsx` (Active Badge Check/Set overflow) |
| Event upload history (attendee + company tabs) | `src/pages/AttendeeUploads.jsx` + `ui/UploadsTabs.jsx` + `ui/AttendeeUploadHistoryPanel.jsx` + `ui/CompanyUploadHistoryPanel.jsx` + `src/components/uploadHistory/` |
| Email page: Category Emails vs Templates guide, meeting template starter | `src/components/email/EmailTabGuide.jsx` + `emailConfigTabs.js` (`EMAIL_TAB_GUIDE`) + `templates/constants/emailTemplateTypes.js` (`MEETING_TEMPLATE_TYPE`, `meeting_` slugs) + `templates/domain/buildNewEmailTemplate.js` |
| Verify AR offline (pay later / pending) payment | `src/features/AdditionalRequirements/ui/VerifyOfflinePaymentModal.jsx` + `ui/ProofAttachField.jsx` (attach supporting doc) + `hooks/useVerifyOfflinePayment.js` + `api/offlinePaymentApi.js` (POST `/admin/events/:id/additional-requirements/orders/:order_id/verify-offline-payment/`) + `src/pages/AdditionalRequirementsOrders.jsx` |
| Create EA company / co-exhibitor | `src/features/Companies/ui/CreateCompanyPage.jsx` + `api/companyApi.js` |
| Edit EA company | `src/features/Companies/ui/EditCompanyPage.jsx` + `domain/buildCompanyPatchFormData.js` (`sponsor_rank`; list rows with a positive rank are yellow) |
| Company Detail + Setup Progress | `src/features/Companies/ui/CompanyDetailsPage.jsx` + `SetupProgressSection.jsx` |
| Exhibitor overview / checklist | `api/companyApi.js` (`getExhibitorOverview`) + `hooks/useExhibitorOverview.js` |
| Company Reports tab (all company reports + samples) | `src/features/Companies/ui/CompanyReportsTab.jsx` + `domain/companyReportCatalog.js` (+ `companyReportSamples.js`) + `api/companyReportsApi.js` (company export, contractor report, invitee, AR orders) |
| Checklist Reminder tab | `src/features/Companies/ui/ChecklistReminderTab.jsx` + `api/checklistReminderApi.js` |
| Exhibitor checklist status (who completed / who was reminded) | `src/features/Companies/ui/ChecklistStatusView.jsx` + `hooks/useChecklistStatusList.js` + `domain/checklistStatusFilters.js` |
| Company reminder history (drawer + company detail card) | `ui/CompanyReminderHistoryDrawer.jsx`, `ui/CompanyRemindersCard.jsx`, `hooks/useCompanyReminderHistory.js` |
| Checklist remind + progress poll | `hooks/useSetupChecklistRemind.js` + `ui/RemindSendProgress.jsx` |
| Reset exhibitor POC password | `src/features/Companies/ui/ExhibitorPasswordResetControl.jsx` + attendee bar: `ui/AttendeeSelectionBar.jsx` (single POC) |
| Change exhibitor POC to another attendee | `src/features/Attendees/ui/ChangeExhibitorPocControl.jsx` + `hooks/useChangeExhibitorPoc.js` + attendee bar `ui/AttendeeSelectionBar.jsx` (single selected exhibitor; disabled when already POC) + `domain/exhibitorPoc.js` + `Companies/api/companyApi.js` (`changeExhibitorPoc`, POST `/events/:id/exhibitor/poc/`); distinct from password reset, which only resends mail |
| Edit exhibitor POC login (email / name / phone) | `src/features/Attendees/ui/EditPocLoginControl.jsx` + `hooks/usePocLogin.js` + `api/pocLoginApi.js` (GET/PATCH `/events/:id/coexhibitor/attendees/:badgeId/`); button in `ui/AttendeeDetailModal.jsx` for POC badges only; change-POC is disabled for attendees without an email |
| Bulk lock / feature companies | `src/features/Companies/ui/ExhibitorListActionsBar.jsx` + `ExhibitorListRowMenu.jsx` + `api/companyApi.js` (`bulkAction`) |
| Download / email exhibitor CSV report | `ui/CompaniesReportsMenu.jsx` + `ui/ExhibitorReportModal.jsx` + `hooks/useExhibitorReport.js` + `api/exhibitorReportApi.js` |
| Company Report metrics modal | `ui/CompanyReportModal.jsx` + `src/components/companies/CompanyComprehensiveReportPanel.jsx` + `CompanyReportMetricRow.jsx` |
| Exhibitor Engagement tab | `ui/ExhibitorEngagementTab.jsx` + `hooks/useExhibitorEngagement.js` + `api/exhibitorEngagementApi.js` |
| Download / email engagement report | `ui/ExhibitorEngagementReportModal.jsx` + `hooks/useExhibitorEngagementReport.js` + `api/exhibitorEngagementApi.js` (`format=csv` / `send_to_emails` / `include_matchmaking_questions` / `include_login_info`) |
| Exhibitor list sort | `domain/companyListSort.js` + `ui/ExhibitorListToolbar.jsx` + `ui/ExhibitorListActionsBar.jsx` |
| Company FormData / errors | `src/features/Companies/domain/buildCompanyFormData.js`, `parseCompanyError.js` |
| Agenda list / edit session | `src/features/Agenda/ui/AgendaListPage.jsx`, `AgendaEditPage.jsx` (`force_attendance` block slot) |
| Agenda API create/update | `src/services/agendaService.js` + `domain/buildAgendaFormData.js` |
| Speaker/moderator payload shape | `src/features/Agenda/domain/normalizePeople.js` |
| SC manage users / detail page | `src/features/ScManageUsers/ui/UserDetailsPage.jsx`, `ManageUsersPage.jsx` |
| SC users list filter by id | `ui/ManageUsersFilters.jsx` + `hooks/useScManageUsersList.js` (`GET /evc/admin/users/?id=`) |
| EA login with SnapCard (`/login-snapcard`) | `src/features/SnapCardLogin/` (api → domain → hooks → ui), `src/pages/LoginSnapCard.jsx`; session renewal `hooks/useEASessionRefresh.js` |
| SC ADMIN login / profile | `src/features/ScAuth/domain/scLoginUser.js`, `src/features/ScProfile/ui/ScProfilePage.jsx` |
| Auth restore / host URL | `src/contexts/authSession.js`, `src/storage/webStorage.js`, `src/App.jsx`, `src/components/ProtectedRoute.jsx` |
| Auth logout / other tabs | `src/contexts/useCrossTabAuthSync.js` + `AuthContext.jsx` + `webStorage.js` (`discardTabSessionIfLoggedOut`) |
| SC user pending requests | `src/features/ScManageUsers/ui/PendingCardsTab.jsx`, `hooks/useUserPendingCards.js` |
| SC user card activity | `src/features/ScManageUsers/ui/CardRequestActivityTab.jsx`, `hooks/useUserCardRequests.js` |
| SC saved cards Active/Archived | `src/features/ScManageUsers/ui/SavedCardsTab.jsx`, `hooks/useUserSavedCards.js` |
| SC restore / permanent delete card | `src/features/ScManageUsers/hooks/useSavedCardMutations.js`, `api/userCardsApi.js` |
| SC email templates | `src/features/ScEmailTemplates/ui/EmailTemplatesPage.jsx` + `api/emailTemplateApi.js` |
| SC email template create/edit content | `ui/EmailTemplateEditorLayout.jsx` + `EmailTemplatePreviewCanvas.jsx` + `EmailTemplateFormModalShell.jsx` |
| EA category / template body import | `src/components/email/shared/EmailBodyEditor.jsx` + `EmailFileImport.jsx` + `readHtmlFile.js` |
| Themed alert / confirm | `src/components/alert/AlertModal.jsx` + `src/contexts/AlertContext.jsx` (`useAlert`) |
| WhatsApp templates archive | `src/features/WhatsApp/hooks/useWhatsAppTemplateList.js` + `api/whatsappTemplateApi.js` |
| Email campaign history / scheduled | `src/features/EmailCampaigns/ui/EmailCampaignsPage.jsx` + `ui/CampaignListRow.jsx` (Date: Created + Updated) + `hooks/useEmailCampaignList.js` (`count` + list) + `ui/CampaignRowActions.jsx` |
| Dashboard datetime (en-IN, IST) | `src/utils/formatDateTime.js` + EmailCampaigns `domain/campaignHelpers.js` (`formatCampaignDate`, `campaignDateLines`) |
| EA template list filters | `src/components/email/templates/domain/parseTemplateFilters.js` + `EmailTemplateFilters.jsx` |
| EA template create by type | `templates/constants/emailTemplateTypes.js` + `CreateTemplateTypePicker.jsx` + `buildNewEmailTemplate.js` |
| EA template row actions | `src/components/email/templates/components/TemplateActionsModal.jsx` + `TemplateRowActions.jsx` + `EmailTemplates.jsx` |
| EA template content_variables | `src/components/email/templates/domain/contentVariables.js` + `TemplateSupportingVariables.jsx` + `usePlaceholderHighlight.js` |
| EA invitee type placeholders | `InviteeTypePlaceholderForm.jsx` + `inviteeLinkPlaceholder.js` + `useInviteeLinkPlaceholders.js` |
| Event settings AR tax list | `src/pages/event-settings/exhibitorPortalDefaults.js` + `ArTaxList.jsx` + `useAdditionalRequirement.js` |
| Event settings / exhibitor meeting diary | `src/pages/event-settings/CompanyAccessControlsSection.jsx` + `exhibitorPortalDefaults.js` (`exhibitor_portal_data.meeting_diary.is_meeting_option_active`) |
| Event settings / contractor registration info | `src/pages/event-settings/ContractorRegistrationInfoSection.jsx` + `useContractorRegistrationInfo.js` + `exhibitorPortalDefaults.js` (`exhibitor_portal_data.contractor_registration_information`, Companies tab) |
| Event settings / chat reminder | `src/features/ChatReminder/ui/ChatReminderPage.jsx` + `api/chatReminderApi.js` (`/event/:id/settings?tab=chat-reminder`) |
| Event settings / complimentary invitee links | `src/pages/event-settings/ComplimentaryInviteeLinkItem.jsx` (`is_active` enable/disable, `is_complementary`) |
| Matchmaking questions / copy | `src/features/Matchmaking/ui/MatchmakingQuestions.jsx` + `api/matchmakingFormApi.js` (`/event/:id/matchmaking?tab=questions`) |
| Matchmaking titles (offering/seeking/short/filter) | `ui/QuestionTitleFields.jsx` (editor) + `ui/QuestionLabelsSummary.jsx` (card) + `ui/MatchSideBadge.jsx` (Offering/Seeking tag); keys `title`, `title_seeking`, `short_title_offering` (raw short_title, sent as `short_title`), `short_title_seeking`, `title_filter` |
| Attendee matchmaking answers | `src/features/Matchmaking/ui/AttendeeMatchmakingAnswers.jsx` (Seeking/Offering each send `answer_for`) |
| SurveyJS mapping / OTM form JSON | `src/features/Matchmaking/api/matchmakingSurveyApi.js` + `ui/SurveyMapping/` (`/event/:id/matchmaking?tab=mapping`) |
| SurveyJS mapping CSV & backfill | `ui/SurveyBackfill/` + `api/matchmakingSurveyBackfillApi.js` + `api/matchmakingSurveyBackfillUploadsApi.js` (`?tab=backfill`; mapping list + upload history) |
| Meeting stats report | `src/features/MeetingStats/ui/MeetingStatsReportTab.jsx` + `api/meetingStatsReportApi.js` |
| Visiq subscribers / imports | `src/features/Visiq/ui/VisiqPage.jsx` + `api/importApi.js` (preview/download) + `hooks/useImportFileActions.js` |
| AI system prompt presets | `src/features/AiPresets/ui/AiPresetsPage.jsx` + `api/aiPresetsApi.js` + `ui/AiPresetPreviewPage.jsx` |

## Constraints

- Max **200 lines** per source file
- Feature code under `src/features/<Name>/`; thin pages in `src/pages/`
