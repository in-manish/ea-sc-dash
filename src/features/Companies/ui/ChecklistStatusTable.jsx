import ChecklistStatusRow from './ChecklistStatusRow';

const HEADERS = ['Company', 'POC', 'Progress', 'Pending steps', 'Reminders', 'Last status', ''];

/** Exhibitor status table with page-level select-all. Keeps rows visible while reloading. */
export default function ChecklistStatusTable({
  eventId,
  rows,
  loading,
  selectedIds,
  onToggle,
  onTogglePage,
  onOpenHistory,
}) {
  if (!rows.length) {
    return (
      <div className="py-16 text-center text-text-tertiary text-sm border border-border rounded-lg">
        {loading ? 'Loading exhibitors…' : 'No exhibitors match these filters.'}
      </div>
    );
  }
  const allSelected = rows.every((row) => selectedIds.has(row.companyId));
  return (
    <div
      className={`overflow-x-auto border border-border rounded-lg bg-bg-primary transition-opacity ${
        loading ? 'opacity-60' : ''
      }`}
    >
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-secondary text-xs uppercase tracking-wide text-text-tertiary">
            <th className="px-3 py-3 w-8">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={() => onTogglePage(rows, !allSelected)}
                aria-label="Select page"
              />
            </th>
            {HEADERS.map((label) => (
              <th key={label || 'actions'} className="px-3 py-3 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <ChecklistStatusRow
              key={row.companyId}
              eventId={eventId}
              row={row}
              selected={selectedIds.has(row.companyId)}
              onToggle={onToggle}
              onOpenHistory={onOpenHistory}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
