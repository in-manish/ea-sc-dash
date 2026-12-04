import { useState } from 'react';
import { Search } from 'lucide-react';

const FIELD =
  'px-2.5 py-1.5 border border-border rounded-md bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent';

const SELECTS = [
  { key: 'cs_checklist', label: 'Checklist', options: [['', 'All'], ['incomplete', 'Incomplete'], ['complete', 'Complete']] },
  { key: 'cs_reminded', label: 'Reminded', options: [['', 'All'], ['yes', 'Reminded'], ['no', 'Never reminded']] },
  { key: 'cs_last_status', label: 'Last status', options: [['', 'All'], ['sent', 'Sent'], ['error', 'Failed'], ['skipped', 'Skipped']] },
  { key: 'cs_has_poc', label: 'POC', options: [['', 'All'], ['true', 'Has POC'], ['false', 'No POC']] },
  { key: 'cs_role', label: 'Role', options: [['', 'All'], ['parent_exhibitor', 'Exhibitor'], ['co_exhibitor', 'Co-exhibitor']] },
  {
    key: 'cs_sort',
    label: 'Sort',
    options: [['', 'Company name'], ['progress', 'Progress'], ['last_sent_at', 'Last reminded'], ['sent_count', 'Reminders sent']],
  },
  { key: 'cs_order', label: 'Order', options: [['', 'Ascending'], ['desc', 'Descending']] },
];

/** Dropdown filters + search. onChange(patch) resets to page 1. */
export default function ChecklistStatusFilterBar({ filters, onChange, onClear }) {
  return (
    <div className="flex flex-wrap items-end gap-2 mb-4">
      <SearchField
        key={filters.cs_search}
        value={filters.cs_search}
        onApply={(value) => onChange({ cs_search: value })}
      />
      <label className="flex items-center gap-1.5 self-center mt-4 text-xs text-text-primary cursor-pointer">
        <input
          type="checkbox"
          checked={filters.cs_overdue === 'true'}
          onChange={(e) => onChange({ cs_overdue: e.target.checked ? 'true' : '' })}
        />
        Overdue only
      </label>
      {SELECTS.map((sel) => (
        <label key={sel.key} className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-text-tertiary">{sel.label}</span>
          <select
            className={FIELD}
            value={filters[sel.key]}
            onChange={(e) => onChange({ [sel.key]: e.target.value })}
          >
            {sel.options.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button type="button" className="btn btn-ghost btn-sm text-text-secondary" onClick={onClear}>
        Clear
      </button>
    </div>
  );
}

/** Search box, applied on Enter / blur. Re-mounted (key) when the URL value changes. */
function SearchField({ value, onApply }) {
  const [search, setSearch] = useState(value);
  const applySearch = () => {
    if (search.trim() !== value) onApply(search.trim());
  };
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-medium text-text-tertiary">Search</span>
      <span className="relative">
        <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-text-tertiary" />
        <input
          type="search"
          className={`${FIELD} pl-7 w-56`}
          placeholder="Company, POC name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && applySearch()}
          onBlur={applySearch}
        />
      </span>
    </label>
  );
}
