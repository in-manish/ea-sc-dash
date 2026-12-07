/**
 * Parse exhibitor checklist status rows and reminder history from the EA API.
 * Counts default to 0; null keeps meaning ("never sent", "no POC").
 */

const num = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0);

export function parsePendingStep(step) {
  return {
    stepId: step?.step_id || '',
    title: step?.step_title || String(step?.step_id || '').replace(/_/g, ' '),
    deadline: step?.deadline || '',
    daysLeft: step?.days_left ?? null,
    daysOverdue: num(step?.days_overdue),
    isOverdue: Boolean(step?.is_overdue),
    isDueSoon: Boolean(step?.is_due_soon),
  };
}

export function parseStatusRow(row) {
  const checklist = row?.checklist || {};
  const reminders = row?.reminders || {};
  return {
    companyId: row?.company_id,
    companyName: row?.company_name || `Company #${row?.company_id}`,
    role: row?.role || 'parent_exhibitor',
    parentCompany: row?.parent_company || null,
    poc: row?.poc
      ? { badgeId: row.poc.badge_id, name: row.poc.name || '', email: row.poc.email || '' }
      : null,
    checklist: {
      status: checklist.status || 'incomplete',
      done: num(checklist.done),
      total: num(checklist.total),
      progress: num(checklist.progress),
      overdueCount: num(checklist.overdue_count),
      pendingSteps: (checklist.pending_steps || []).map(parsePendingStep),
    },
    reminders: {
      sentCount: num(reminders.sent_count),
      autoSentCount: num(reminders.auto_sent_count),
      manualSentCount: num(reminders.manual_sent_count),
      lastSentAt: reminders.last_sent_at || null,
      lastStatus: reminders.last_status || null,
      lastError: reminders.last_error || null,
      lastAttemptAt: reminders.last_attempt_at || null,
    },
  };
}

export function parseStatusSummary(summary) {
  return {
    total: num(summary?.total),
    complete: num(summary?.complete),
    incomplete: num(summary?.incomplete),
    overdue: num(summary?.overdue),
    never_reminded: num(summary?.never_reminded),
    last_failed: num(summary?.last_failed),
    no_poc: num(summary?.no_poc),
  };
}

export function parseStatusResponse(data) {
  return {
    rows: (data?.results || []).map(parseStatusRow),
    count: num(data?.count),
    summary: parseStatusSummary(data?.summary),
  };
}

export function parseHistoryItem(item) {
  return {
    logId: item?.log_id,
    trigger: item?.trigger || '',
    reasons: Array.isArray(item?.reasons) ? item.reasons : [],
    at: item?.at || null,
    status: item?.status || '',
    error: item?.error || null,
    pocName: item?.poc_name || '',
    pocEmail: item?.poc_email || '',
    steps: (item?.steps || []).map(parsePendingStep),
  };
}

/** "Manage booth due in 1 day" / "7 days before event start" / "Manual". */
export function formatReminderReason(reason) {
  if (reason?.type === 'event_start') {
    return `${reason.offset} day${reason.offset === 1 ? '' : 's'} before event start`;
  }
  if (reason?.type === 'step_deadline') {
    const step = String(reason.step_id || '').replace(/_/g, ' ');
    return `${step} due in ${reason.offset} day${reason.offset === 1 ? '' : 's'}`;
  }
  return '';
}

export function formatReminderReasons(reasons, trigger) {
  const text = (reasons || []).map(formatReminderReason).filter(Boolean).join(' · ');
  if (text) return text;
  return trigger === 'manual' ? 'Sent by organizer' : '—';
}

/** Chip text for one pending step. */
export function pendingStepLabel(step) {
  if (step.isOverdue) return `${step.title} · overdue ${step.daysOverdue}d`;
  if (step.isDueSoon && step.daysLeft != null) return `${step.title} · due in ${step.daysLeft}d`;
  if (step.deadline) return `${step.title} · due ${step.deadline}`;
  return step.title;
}

export function pendingStepTone(step) {
  if (step.isOverdue) return 'bg-red-50 text-red-800 border-red-200';
  if (step.isDueSoon) return 'bg-amber-50 text-amber-900 border-amber-200';
  return 'bg-bg-tertiary text-text-primary border-border';
}
