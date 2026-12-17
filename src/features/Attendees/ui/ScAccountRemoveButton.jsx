import { useState } from 'react';
import { Loader2, UserX } from 'lucide-react';

/**
 * "Remove SnapCard Account" with an inline confirm step (no browser dialog). After removal the badge keeps
 * its name (now editable as a name override) and loses its SnapCard person and meeting-diary record.
 */
const ScAccountRemoveButton = ({ onRemove, removing = false, disabled = false }) => {
    const [confirming, setConfirming] = useState(false);

    if (!confirming) {
        return (
            <button
                type="button"
                className="btn btn-secondary inline-flex items-center gap-2 text-status-danger"
                onClick={() => setConfirming(true)}
                disabled={disabled || removing}
                title="Unlink this badge from the attendee's SnapCard account"
            >
                <UserX size={16} />
                Remove SnapCard Account
            </button>
        );
    }
    return (
        <div className="inline-flex items-center gap-2 text-sm">
            <span className="text-text-secondary">Remove the SnapCard account from this badge?</span>
            <button
                type="button"
                className="btn btn-secondary inline-flex items-center gap-2 text-status-danger whitespace-nowrap"
                onClick={async () => {
                    const done = await onRemove();
                    if (!done) setConfirming(false);
                }}
                disabled={removing}
            >
                {removing && <Loader2 size={14} className="animate-spin" />}
                Yes, remove
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setConfirming(false)} disabled={removing}>
                Keep
            </button>
        </div>
    );
};

export default ScAccountRemoveButton;
