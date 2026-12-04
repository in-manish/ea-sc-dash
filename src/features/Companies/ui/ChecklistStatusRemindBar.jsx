import { useState } from 'react';
import { Bell, Loader2 } from 'lucide-react';
import { useSetupChecklistRemind } from '../hooks/useSetupChecklistRemind';
import ConfirmRemindSendModal from './ConfirmRemindSendModal';
import RemindSendProgress from './RemindSendProgress';

/**
 * Remind the selected exhibitors (all their pending steps). More than one
 * needs the type-"send" confirmation. onSent refreshes the status list.
 */
export default function ChecklistStatusRemindBar({ eventId, token, selectedIds, onCleared, onSent }) {
  const [confirming, setConfirming] = useState(false);
  const { remindSuccess, remindError, progress, sendRemind, isReminding } = useSetupChecklistRemind({
    eventId,
    token,
    onSuccess: onSent,
  });
  const ids = [...selectedIds];

  const run = () => {
    setConfirming(false);
    void sendRemind({
      companyIds: ids,
      key: 'selected',
      successMessage: `Reminder sent to ${ids.length} compan${ids.length === 1 ? 'y' : 'ies'}.`,
    }).then((ok) => {
      if (ok) onCleared();
    });
  };

  return (
    <div className="space-y-2 mb-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-primary btn-sm inline-flex items-center gap-1.5 disabled:opacity-50"
          disabled={isReminding || !ids.length}
          onClick={() => (ids.length > 1 ? setConfirming(true) : run())}
        >
          {isReminding ? <Loader2 size={14} className="animate-spin" /> : <Bell size={14} />}
          Remind selected ({ids.length})
        </button>
        {ids.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" disabled={isReminding} onClick={onCleared}>
            Clear selection
          </button>
        )}
        <span className="text-xs text-text-tertiary">
          Complete companies are skipped. Selection is kept across pages.
        </span>
      </div>
      <RemindSendProgress progress={progress} />
      {remindSuccess && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-md px-3 py-2 m-0">
          {remindSuccess}
        </p>
      )}
      {remindError && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2 m-0">
          {remindError}
        </p>
      )}
      {confirming && (
        <ConfirmRemindSendModal
          mode="selected"
          selectedCount={ids.length}
          onConfirm={run}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
