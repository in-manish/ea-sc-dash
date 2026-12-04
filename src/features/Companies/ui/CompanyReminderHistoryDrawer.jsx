import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCompanyReminderHistory } from '../hooks/useCompanyReminderHistory';
import CompanyReminderHistoryList from './CompanyReminderHistoryList';

/** Side drawer: every checklist reminder one company received. row = parsed status row. */
export default function CompanyReminderHistoryDrawer({ eventId, token, row, onClose, onUnauthorized }) {
  const { items, loading, error } = useCompanyReminderHistory({
    eventId,
    companyId: row?.companyId,
    token,
    onUnauthorized,
  });
  if (!row) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[1100]" onClick={onClose} />
      <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-bg-primary border-l border-border shadow-xl z-[1101] flex flex-col">
        <header className="flex items-start justify-between gap-3 px-5 py-4 border-b border-border">
          <div className="min-w-0">
            <h3 className="m-0 text-base font-semibold text-text-primary truncate">
              {row.companyName}
            </h3>
            <p className="m-0 text-xs text-text-secondary">
              {row.checklist.done}/{row.checklist.total} steps done ·{' '}
              {row.poc ? row.poc.email || row.poc.name : 'No POC'}
            </p>
            <Link
              to={`/event/${eventId}/companies/${row.companyId}`}
              className="text-xs text-accent hover:underline"
            >
              Open company
            </Link>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5">
          <CompanyReminderHistoryList items={items} loading={loading} error={error} />
        </div>
      </aside>
    </>
  );
}
