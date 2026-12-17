import { Loader2, Save } from 'lucide-react';
import useScAccountEdit from '../hooks/useScAccountEdit';
import ScAccountRemoveButton from './ScAccountRemoveButton';

const inputClass = (hasError) =>
    `w-full px-3 py-2 border rounded-md text-sm outline-none transition-colors bg-transparent ${
        hasError ? 'border-red-500' : 'border-border focus:border-accent focus:ring-1 focus:ring-accent/20'
    }`;

const FIELDS = [
    { key: 'name', label: 'Name', type: 'text', maxLength: 100 },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'country_code', label: 'Country code', type: 'text', maxLength: 4, digits: true },
    { key: 'phone_number', label: 'Phone', type: 'text', digits: true },
];

/**
 * Edit window, linked attendee: the person's SnapCard account (name / email / phone). Saved to SnapCard
 * through EA with its own button; the badge fields below keep their own Save.
 */
const ScAccountSection = ({ eventId, uuid, token, attendee, onSaved, onRemove, removing = false, disabled = false }) => {
    const sc = useScAccountEdit({ eventId, uuid, token, attendee, onSaved });
    return (
        <section className="space-y-4 mb-6 p-4 border border-border rounded-md bg-bg-secondary">
            <div>
                <h3 className="text-sm font-bold text-text-primary">SnapCard account</h3>
                <p className="text-xs text-text-tertiary">
                    The attendee&apos;s personal contact. Saved to their SnapCard account. An email or phone the person
                    has verified can only be changed by them.
                </p>
            </div>
            {sc.error && <div className="bg-red-50 text-red-800 p-2 border border-red-200 rounded-md text-sm">{sc.error}</div>}
            {sc.notice && <div className="text-sm text-status-success">{sc.notice}</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FIELDS.map((field) => (
                    <div key={field.key} className="space-y-1">
                        <label className="text-sm font-medium text-text-secondary">{field.label}</label>
                        <input
                            type={field.type}
                            maxLength={field.maxLength}
                            value={sc.form[field.key]}
                            onChange={(e) => sc.setField(field.key, field.digits ? e.target.value.replace(/\D/g, '') : e.target.value)}
                            className={inputClass(sc.fieldErrors[field.key])}
                        />
                        {sc.fieldErrors[field.key] && <p className="text-xs text-status-danger">{sc.fieldErrors[field.key]}</p>}
                    </div>
                ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <ScAccountRemoveButton onRemove={onRemove} removing={removing} disabled={disabled || sc.saving} />
                <button
                    type="button"
                    className="btn btn-secondary inline-flex items-center gap-2"
                    onClick={sc.save}
                    disabled={!sc.dirty || sc.saving || disabled}
                >
                    {sc.saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    Save SnapCard Account
                </button>
            </div>
        </section>
    );
};

export default ScAccountSection;
