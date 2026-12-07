import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useChecklistStatusList } from '../hooks/useChecklistStatusList';
import {
  EMPTY_STATUS_FILTERS,
  STATUS_PAGE_SIZE,
  SUMMARY_CHIP_FILTERS,
  activeSummaryChip,
  readStatusFilters,
  readStatusPage,
  writeStatusFilters,
} from '../domain/checklistStatusFilters';
import ChecklistStatusFilterBar from './ChecklistStatusFilterBar';
import ChecklistStatusRemindBar from './ChecklistStatusRemindBar';
import ChecklistStatusSummary from './ChecklistStatusSummary';
import ChecklistStatusTable from './ChecklistStatusTable';
import CompanyReminderHistoryDrawer from './CompanyReminderHistoryDrawer';

/**
 * Checklist Reminder → Exhibitor status (default view): who completed which steps,
 * who was reminded, and what happened. Filters/page live in the URL (cs_*).
 */
export default function ChecklistStatusView({ eventId, token }) {
  const { logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = readStatusFilters(searchParams);
  const page = readStatusPage(searchParams);
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [historyRow, setHistoryRow] = useState(null);

  const { rows, count, summary, loading, error, denied, reload } = useChecklistStatusList({
    eventId,
    token,
    filters,
    page,
    enabled: true,
    onUnauthorized: logout,
  });

  const update = (nextFilters, nextPage = 1) => {
    const params = new URLSearchParams(searchParams);
    writeStatusFilters(params, nextFilters, nextPage);
    setSearchParams(params);
  };

  const toggle = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePage = (pageRows, select) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      pageRows.forEach((row) => (select ? next.add(row.companyId) : next.delete(row.companyId)));
      return next;
    });
  };

  if (denied) {
    return <p className="text-sm text-text-secondary">You don't have access to exhibitor checklist status.</p>;
  }

  const totalPages = Math.max(1, Math.ceil(count / STATUS_PAGE_SIZE));
  const sortKeys = { cs_sort: filters.cs_sort, cs_order: filters.cs_order };

  return (
    <div>
      <ChecklistStatusSummary
        summary={summary}
        activeChip={activeSummaryChip(filters)}
        onChipClick={(key) =>
          update({ ...EMPTY_STATUS_FILTERS, ...sortKeys, ...(key ? SUMMARY_CHIP_FILTERS[key] : {}) })
        }
      />
      <ChecklistStatusFilterBar
        filters={filters}
        onChange={(patch) => update({ ...filters, ...patch })}
        onClear={() => update(EMPTY_STATUS_FILTERS)}
      />
      <ChecklistStatusRemindBar
        eventId={eventId}
        token={token}
        selectedIds={selectedIds}
        onCleared={() => setSelectedIds(new Set())}
        onSent={reload}
      />
      {error && (
        <p className="mb-3 text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">{error}</p>
      )}
      <ChecklistStatusTable
        eventId={eventId}
        rows={rows}
        loading={loading}
        selectedIds={selectedIds}
        onToggle={toggle}
        onTogglePage={togglePage}
        onOpenHistory={setHistoryRow}
      />
      <div className="flex items-center justify-between mt-4 text-sm text-text-secondary">
        <span>
          {count} exhibitor{count === 1 ? '' : 's'}
        </span>
        {count > STATUS_PAGE_SIZE && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page <= 1 || loading}
              onClick={() => update(filters, page - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page >= totalPages || loading}
              onClick={() => update(filters, page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
      <CompanyReminderHistoryDrawer
        eventId={eventId}
        token={token}
        row={historyRow}
        onClose={() => setHistoryRow(null)}
        onUnauthorized={logout}
      />
    </div>
  );
}
