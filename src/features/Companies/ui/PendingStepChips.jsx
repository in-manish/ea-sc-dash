import { pendingStepLabel, pendingStepTone } from '../domain/checklistStatusRows';

/** Pending checklist steps as chips; overdue red, due soon amber. Shows `max`, then "+N". */
export default function PendingStepChips({ steps, max = 3 }) {
  if (!steps?.length) return <span className="text-xs text-text-tertiary">—</span>;
  const shown = steps.slice(0, max);
  const rest = steps.length - shown.length;
  return (
    <div className="flex flex-wrap gap-1">
      {shown.map((step) => (
        <span
          key={step.stepId}
          className={`inline-flex py-0.5 px-2 rounded text-[11px] border capitalize ${pendingStepTone(step)}`}
        >
          {pendingStepLabel(step)}
        </span>
      ))}
      {rest > 0 && (
        <span
          className="inline-flex py-0.5 px-2 rounded text-[11px] border bg-bg-tertiary text-text-secondary border-border"
          title={steps.slice(max).map(pendingStepLabel).join('\n')}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}
