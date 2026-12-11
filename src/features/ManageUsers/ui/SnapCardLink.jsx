// SnapCard link of a staff user (single sign-in): status pill, list filter and "Link now" in the detail panel.
import React, { useState } from 'react';
import { Loader2, Link2 } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { linkManageUserToSnapCard } from '../api/manageUsersApi';

const STATUS = {
    linked: { label: 'Linked', className: 'bg-emerald-500/10 text-status-success' },
    not_linked: { label: 'Not linked', className: 'bg-amber-500/10 text-amber-600' },
    not_staff: { label: 'Not staff', className: 'bg-bg-tertiary text-text-tertiary' },
};

const HINT = {
    linked: 'Logs in with SnapCard. Name, email and phone come from this SnapCard account.',
    not_linked: "Enter the person's email or phone: they are found (or created) in SnapCard and linked.",
    not_staff: 'No organizer / staff / kiosk / scan / print permission, so no SnapCard login here.',
};

const SC_LINK_FILTERS = [
    { value: '', label: 'SnapCard: all' },
    { value: 'linked', label: 'SnapCard: linked' },
    { value: 'not_linked', label: 'SnapCard: not linked' },
];

export const SnapCardLinkBadge = ({ scLink }) => {
    const status = STATUS[scLink?.status];
    if (!status) return <span className="text-text-tertiary text-xs">-</span>;
    return (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${status.className}`}>
            {status.label}
        </span>
    );
};

export const SnapCardLinkFilter = ({ value, onChange }) => (
    <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-3 bg-bg-secondary border border-border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
    >
        {SC_LINK_FILTERS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
        ))}
    </select>
);

const INPUT = 'w-full px-2.5 py-1.5 bg-bg-secondary border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-accent';

/** Detail-panel block: status, SnapCard id, and "Link" (email / phone) for staff users that aren't linked. */
export const SnapCardLinkDetail = ({ user, onLinked }) => {
    const { token } = useAuth();
    const [isLinking, setIsLinking] = useState(false);
    const [error, setError] = useState('');
    const [contact, setContact] = useState({ email: '', phone_number: '', country_code: '91' });
    const scLink = user?.sc_link;
    const canLink = scLink?.status === 'not_linked';
    const setField = (key) => (e) => setContact((prev) => ({ ...prev, [key]: e.target.value }));

    const linkNow = async () => {
        const email = contact.email.trim();
        const phone = contact.phone_number.trim();
        if (!email && !phone) {
            setError('Enter an email or phone number.');
            return;
        }
        setIsLinking(true);
        setError('');
        try {
            const body = { country_code: contact.country_code.trim().replace(/^\+/, '') };
            if (email) body.email = email;
            if (phone) body.phone_number = phone;
            const data = await linkManageUserToSnapCard(token, user.id, body);
            onLinked(data.user);
        } catch (err) {
            setError(err.body?.message || err.message || 'Could not link to SnapCard.');
        } finally {
            setIsLinking(false);
        }
    };

    return (
        <div className="py-3 border-b border-border">
            <dt className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider mb-1">SnapCard login</dt>
            <dd className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                    <SnapCardLinkBadge scLink={scLink} />
                    {scLink?.evc_id && <span className="text-xs font-mono text-text-secondary">SnapCard #{scLink.evc_id}</span>}
                </div>
                {scLink && <p className="text-xs text-text-tertiary">{HINT[scLink.status]}</p>}
                {canLink && (
                    <div className="space-y-2">
                        <input type="email" placeholder="Email" value={contact.email} onChange={setField('email')} disabled={isLinking} className={INPUT} />
                        <div className="flex gap-2">
                            <input type="text" placeholder="91" value={contact.country_code} onChange={setField('country_code')} disabled={isLinking} className={`${INPUT} w-16`} />
                            <input type="text" placeholder="Phone" value={contact.phone_number} onChange={setField('phone_number')} disabled={isLinking} className={INPUT} />
                        </div>
                        <button
                            type="button"
                            onClick={linkNow}
                            disabled={isLinking}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white disabled:opacity-60"
                        >
                            {isLinking ? <Loader2 size={13} className="animate-spin" /> : <Link2 size={13} />}
                            Link to SnapCard
                        </button>
                    </div>
                )}
                {error && <p className="text-xs text-status-danger">{error}</p>}
            </dd>
        </div>
    );
};
