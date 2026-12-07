import { Loader2 } from 'lucide-react';
import { formatDateTime } from '../../../utils/formatDateTime';
import { formatReminderReasons } from '../domain/checklistStatusRows';
import PendingStepChips from './PendingStepChips';
import ReminderStatusChip from './ReminderStatusChip';

/** Reminder history for one company: when, why, who, status, which steps. */
export default function CompanyReminderHistoryList({ items, loading, error }) {
  if (loading && !items.length) {
    return (
      <div className="flex items-center gap-2 py-6 text-sm text-text-tertiary">
        <Loader2 size={16} className="animate-spin text-accent" />
        Loading reminders…
      </div>
    );
  }
  if (error) {
    return (
      <p className="m-0 text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
        {error}
      </p>
    );
  }
  if (!items.length) {
    return <p className="m-0 py-4 text-sm text-text-tertiary">No reminders sent yet.</p>;
  }
  return (
    <ul className="m-0 p-0 list-none divide-y divide-border">
      {items.map((item, idx) => (
        <li key={`${item.logId}-${idx}`} className="py-3 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <ReminderStatusChip status={item.status} />
            <span className="text-sm text-text-primary">{formatDateTime(item.at)}</span>
            <span className="text-xs text-text-tertiary">
              {item.trigger === 'auto' ? 'Auto' : 'Manual'} ·{' '}
              {formatReminderReasons(item.reasons, item.trigger)}
            </span>
          </div>
          {(item.pocName || item.pocEmail) && (
            <p className="m-0 text-xs text-text-secondary">
              To {item.pocName}
              {item.pocEmail && ` <${item.pocEmail}>`}
            </p>
          )}
          {item.error && <p className="m-0 text-xs text-red-700">{item.error}</p>}
          <PendingStepChips steps={item.steps} max={6} />
        </li>
      ))}
    </ul>
  );
}
