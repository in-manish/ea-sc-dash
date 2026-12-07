const TONES = {
  sent: 'bg-green-50 text-green-800 border-green-200',
  error: 'bg-red-50 text-red-800 border-red-200',
  skipped: 'bg-amber-50 text-amber-900 border-amber-200',
  pending: 'bg-blue-50 text-blue-800 border-blue-200',
};

const LABELS = { sent: 'Sent', error: 'Failed', skipped: 'Skipped', pending: 'Pending' };

/** Per-company reminder status (sent / error / skipped / pending). null = never sent. */
export default function ReminderStatusChip({ status, title }) {
  if (!status) return <span className="text-xs text-text-tertiary">Never sent</span>;
  return (
    <span
      title={title || undefined}
      className={`inline-flex py-0.5 px-2 rounded text-[11px] font-medium border ${
        TONES[status] || 'bg-bg-tertiary text-text-primary border-border'
      }`}
    >
      {LABELS[status] || status}
    </span>
  );
}
