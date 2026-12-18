// SnapCard link status of a badge (EA `sc_link_status`):
// linked: badge has its SnapCard person; pending: SnapCard was unreachable when the badge was created,
// EA retries linking in the background; needs_review: EA could not link it (contact conflict, or the
// person already has a badge in this event), the organizer must fix it; none: badge has no contact.

export const SC_LINK_STATUS = {
    LINKED: 'linked',
    PENDING: 'pending',
    NEEDS_REVIEW: 'needs_review',
    NONE: 'none',
};

const LABELS = {
    [SC_LINK_STATUS.LINKED]: 'Linked',
    [SC_LINK_STATUS.PENDING]: 'Link pending',
    [SC_LINK_STATUS.NEEDS_REVIEW]: 'Needs review',
    [SC_LINK_STATUS.NONE]: 'No SnapCard account',
};

const HINTS = {
    [SC_LINK_STATUS.PENDING]: 'SnapCard was unreachable when this badge was created. EA links it automatically.',
    [SC_LINK_STATUS.NEEDS_REVIEW]:
        'EA could not link this badge: the contact belongs to two people, or the person already has a badge in this event.',
};

/** Filter drawer options: value '' = all. */
export const SC_LINK_STATUS_OPTIONS = [
    { value: '', label: 'All' },
    ...Object.values(SC_LINK_STATUS).map((value) => ({ value, label: LABELS[value] })),
];

export const scLinkStatusLabel = (status) => LABELS[status] || null;

export const scLinkStatusHint = (status) => HINTS[status] || null;

/**
 * True when the backend sends `sc_link_status` in the attendee list (EA branch with the ea_attendees index).
 * Older EA branches do not, so the dashboard hides the SnapCard link filter there.
 */
export const listHasScLinkStatus = (attendees = []) => attendees.some((attendee) => attendee?.sc_link_status != null);

/** True for the statuses the organizer should notice in the list (pending, needs review). */
export const isScLinkAttention = (status) =>
    status === SC_LINK_STATUS.PENDING || status === SC_LINK_STATUS.NEEDS_REVIEW;
