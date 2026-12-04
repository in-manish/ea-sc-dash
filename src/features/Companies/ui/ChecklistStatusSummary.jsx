import { SUMMARY_CHIPS } from '../domain/checklistStatusFilters';

/**
 * Totals over the whole event (ignoring filters). Clicking a chip applies its filter;
 * clicking the active chip clears it.
 */
export default function ChecklistStatusSummary({ summary, activeChip, onChipClick }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-sm text-text-secondary mr-1">
        <strong className="text-text-primary">{summary.total}</strong> exhibitors ·{' '}
        <strong className="text-text-primary">{summary.complete}</strong> complete
      </span>
      {SUMMARY_CHIPS.map((chip) => {
        const active = activeChip === chip.key;
        return (
          <button
            key={chip.key}
            type="button"
            onClick={() => onChipClick(active ? null : chip.key)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              active
                ? 'bg-accent text-white border-accent'
                : 'bg-bg-primary text-text-primary border-border hover:bg-bg-secondary'
            }`}
          >
            {chip.label}
            <span className={`ml-1.5 tabular-nums ${active ? 'text-white' : 'text-text-tertiary'}`}>
              {summary[chip.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
