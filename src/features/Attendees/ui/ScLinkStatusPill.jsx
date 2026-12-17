import { AlertTriangle, Clock } from 'lucide-react';
import { SC_LINK_STATUS, isScLinkAttention, scLinkStatusHint, scLinkStatusLabel } from '../domain/scLinkStatus';

/** Small pill in the attendee row for a badge whose SnapCard link is pending or needs review. */
const ScLinkStatusPill = ({ status }) => {
    if (!isScLinkAttention(status)) return null;
    const needsReview = status === SC_LINK_STATUS.NEEDS_REVIEW;
    const Icon = needsReview ? AlertTriangle : Clock;
    return (
        <span
            className={`inline-flex w-fit items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-medium ${
                needsReview ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
            title={scLinkStatusHint(status) || undefined}
        >
            <Icon size={10} />
            SnapCard {scLinkStatusLabel(status)?.toLowerCase()}
        </span>
    );
};

export default ScLinkStatusPill;
