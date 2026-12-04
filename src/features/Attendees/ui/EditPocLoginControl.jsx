import { useState } from 'react';
import { KeyRound, Loader2, X } from 'lucide-react';
import usePocLogin from '../hooks/usePocLogin';

const INPUT = 'w-full px-3 py-2 text-sm border border-border rounded-md bg-bg-primary text-text-primary';

function PocLoginField({ label, value, onChange, error, type = 'text' }) {
    return (
        <label className="flex flex-col gap-1 text-xs text-text-secondary font-medium">
            {label}
            <input type={type} className={INPUT} value={value} onChange={(e) => onChange(e.target.value)} />
            {error && <span className="text-red-700">{error}</span>}
        </label>
    );
}

/** Edit an exhibitor / co-exhibitor POC's portal login (ea.User). Only shown for POC badges. */
export default function EditPocLoginControl({ eventId, token, attendee, onSaved }) {
    const [open, setOpen] = useState(false);
    const poc = usePocLogin({ eventId, token, badgeId: attendee.id });

    const openModal = () => {
        setOpen(true);
        poc.load();
    };

    const onSave = async () => {
        if (await poc.save()) onSaved?.();
    };

    return (
        <>
            <button type="button" className="btn btn-secondary flex items-center gap-2" onClick={openModal}>
                <KeyRound size={16} />
                Edit POC login
            </button>
            {open && (
                <div className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-black/50" onClick={() => !poc.saving && setOpen(false)}>
                    <div role="dialog" aria-modal="true" className="bg-bg-primary rounded-lg border border-border shadow-xl w-full max-w-[440px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="px-5 py-4 border-b border-border flex justify-between items-center">
                            <h3 className="text-base font-bold text-text-primary m-0">Edit POC login</h3>
                            <button type="button" className="bg-transparent border-none text-text-tertiary cursor-pointer" onClick={() => setOpen(false)} disabled={poc.saving}>
                                <X size={18} />
                            </button>
                        </div>
                        <div className="px-5 py-4 flex flex-col gap-3">
                            <p className="text-sm text-text-secondary m-0">
                                The POC logs in to the exhibitor portal with this email. A new email also moves the badge to that person&apos;s SnapCard account.
                            </p>
                            {poc.loading ? (
                                <Loader2 size={18} className="animate-spin text-text-tertiary" />
                            ) : (
                                <>
                                    <PocLoginField label="Login email" type="email" value={poc.form.email} onChange={(v) => poc.setField('email', v)} error={poc.fieldErrors.email} />
                                    <PocLoginField label="Name" value={poc.form.name} onChange={(v) => poc.setField('name', v)} error={poc.fieldErrors.name} />
                                    <div className="grid grid-cols-[90px_1fr] gap-2">
                                        <PocLoginField label="Code" value={poc.form.country_code} onChange={(v) => poc.setField('country_code', v)} error={poc.fieldErrors.country_code} />
                                        <PocLoginField label="Phone" value={poc.form.phone_number} onChange={(v) => poc.setField('phone_number', v)} error={poc.fieldErrors.phone_number} />
                                    </div>
                                </>
                            )}
                            {poc.error && <p className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2 m-0">{poc.error}</p>}
                            {poc.success && <p className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-md px-3 py-2 m-0">{poc.success}</p>}
                        </div>
                        <div className="px-5 py-3 border-t border-border flex justify-end gap-2 bg-bg-secondary">
                            <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)} disabled={poc.saving}>Close</button>
                            <button type="button" className="btn btn-primary flex items-center gap-2" onClick={onSave} disabled={poc.saving || poc.loading}>
                                {poc.saving && <Loader2 size={16} className="animate-spin" />}
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
