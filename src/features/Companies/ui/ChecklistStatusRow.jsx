import { Link } from 'react-router-dom';
import { History } from 'lucide-react';
import { formatDateTime } from '../../../utils/formatDateTime';
import PendingStepChips from './PendingStepChips';
import ReminderStatusChip from './ReminderStatusChip';

/** One exhibitor: POC, checklist progress, pending steps, reminders received. */
export default function ChecklistStatusRow({ eventId, row, selected, onToggle, onOpenHistory }) {
  const { checklist, reminders, poc } = row;
  const complete = checklist.status === 'complete';
  return (
    <tr className="border-b border-border hover:bg-bg-secondary/60 align-top">
      <td className="px-3 py-3">
        <input type="checkbox" checked={selected} onChange={() => onToggle(row.companyId)} />
      </td>
      <td className="px-3 py-3 max-w-[220px]">
        <Link
          to={`/event/${eventId}/companies/${row.companyId}`}
          className="font-medium text-text-primary hover:text-accent"
        >
          {row.companyName}
        </Link>
        {row.role === 'co_exhibitor' && (
          <p className="m-0 text-[11px] text-text-tertiary">
            Co-exhibitor{row.parentCompany?.name ? ` of ${row.parentCompany.name}` : ''}
          </p>
        )}
      </td>
      <td className="px-3 py-3 max-w-[200px]">
        {poc ? (
          <>
            <p className="m-0 text-text-primary truncate">{poc.name || '—'}</p>
            <p className="m-0 text-xs text-text-tertiary truncate">{poc.email || 'No email'}</p>
          </>
        ) : (
          <span className="inline-flex py-0.5 px-2 rounded text-[11px] border bg-red-50 text-red-800 border-red-200">
            No POC
          </span>
        )}
      </td>
      <td className="px-3 py-3 min-w-[120px]">
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-bg-tertiary overflow-hidden">
            <div
              className={`h-full rounded-full ${complete ? 'bg-green-600' : 'bg-accent'}`}
              style={{ width: `${checklist.progress}%` }}
            />
          </div>
          <span className="text-xs tabular-nums text-text-secondary whitespace-nowrap">
            {checklist.done}/{checklist.total}
          </span>
        </div>
      </td>
      <td className="px-3 py-3 max-w-[280px]">
        {complete ? (
          <span className="text-xs text-green-700">All done</span>
        ) : (
          <PendingStepChips steps={checklist.pendingSteps} />
        )}
      </td>
      <td className="px-3 py-3 whitespace-nowrap">
        <p className="m-0 text-text-primary tabular-nums">
          {reminders.sentCount}
          <span className="text-xs text-text-tertiary">
            {' '}
            ({reminders.autoSentCount} auto · {reminders.manualSentCount} manual)
          </span>
        </p>
        <p className="m-0 text-xs text-text-tertiary">
          {reminders.lastSentAt ? `Last ${formatDateTime(reminders.lastSentAt)}` : 'Never sent'}
        </p>
      </td>
      <td className="px-3 py-3">
        {reminders.lastStatus ? (
          <ReminderStatusChip status={reminders.lastStatus} title={reminders.lastError} />
        ) : (
          <span className="text-xs text-text-tertiary">—</span>
        )}
        {reminders.lastError && (
          <p className="m-0 mt-1 text-[11px] text-red-700 max-w-[160px]">{reminders.lastError}</p>
        )}
      </td>
      <td className="px-3 py-3">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          title="Reminder history"
          onClick={() => onOpenHistory(row)}
        >
          <History size={16} />
        </button>
      </td>
    </tr>
  );
}
