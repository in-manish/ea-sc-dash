import React from 'react';
import { Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { FormField, SettingsToggleRow, ToggleSwitch, getInputClass } from './components/SharedComponents';

const LIMIT_MODES = [
    { value: '', label: 'No limit' },
    { value: 'fixed', label: 'Fixed' },
    { value: 'formula', label: 'Formula' },
];

const ComplimentaryInviteeLinkItem = ({
    item,
    index,
    eventId,
    linksLength,
    handleInviteeLinkChange,
    moveInviteeLink,
    removeInviteeLink,
    isInviteeLinkModified,
}) => {
    const isEnabled = item.is_active !== false;
    const getLinkInputClass = (fieldName) =>
        getInputClass(fieldName, isInviteeLinkModified(index, fieldName));

    return (
        <div className={`bg-bg-secondary border rounded-lg p-5 ${isEnabled ? 'border-border' : 'border-dashed border-slate-300'}`}>
            <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-bg-tertiary rounded text-[10px] font-bold text-text-tertiary uppercase tracking-tighter">
                        Link #{index + 1}
                    </span>
                    {!isEnabled && (
                        <span className="px-2 py-0.5 bg-slate-200 rounded text-[10px] font-bold text-text-tertiary uppercase tracking-tighter">
                            Inactive
                        </span>
                    )}
                </div>
                <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                        <div className="flex rounded border border-border overflow-hidden">
                            <button
                                className="w-8 h-8 flex items-center justify-center bg-bg-primary text-text-secondary hover:bg-bg-tertiary disabled:opacity-30"
                                onClick={() => moveInviteeLink(index, -1)}
                                disabled={index === 0}
                                type="button"
                            >
                                <ArrowUp size={14} />
                            </button>
                            <button
                                className="w-8 h-8 flex items-center justify-center bg-bg-primary text-text-secondary border-l border-border hover:bg-bg-tertiary disabled:opacity-30"
                                onClick={() => moveInviteeLink(index, 1)}
                                disabled={index === linksLength - 1}
                                type="button"
                            >
                                <ArrowDown size={14} />
                            </button>
                        </div>
                        <button
                            className="w-8 h-8 flex items-center justify-center rounded border border-border bg-bg-primary text-danger hover:bg-red-50"
                            onClick={() => removeInviteeLink(index)}
                            type="button"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                            Enable
                        </span>
                        <ToggleSwitch
                            name={`is_active_${index}`}
                            checked={isEnabled}
                            isModified={isInviteeLinkModified(index, 'is_active')}
                            onChange={(e) => handleInviteeLinkChange(index, 'is_active', e.target.checked)}
                        />
                    </div>
                </div>
            </div>

            <div className={isEnabled ? '' : 'opacity-50'}>
                <div className="grid grid-cols-1 gap-4">
                    <FormField label="Title *">
                        <input
                            type="text"
                            value={item.title || ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'title', e.target.value)}
                            className={getLinkInputClass('title')}
                            placeholder="e.g. VIP Invitee Access"
                            required
                        />
                    </FormField>
                    <FormField label="Description">
                        <textarea
                            value={item.description || ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'description', e.target.value)}
                            className={getLinkInputClass('description')}
                            rows={3}
                            placeholder="Short description for this invitee link..."
                        />
                    </FormField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <FormField label="Form Value" description="Value matched from the exhibitor form">
                        <input
                            type="text"
                            value={item.form_value || ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'form_value', e.target.value)}
                            className={getLinkInputClass('form_value')}
                            placeholder="e.g. otm-vip-invitee"
                        />
                    </FormField>
                    <FormField label="Link" description="Auto-fills from form value; you can edit manually anytime">
                        <input
                            type="url"
                            value={item.link || ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'link', e.target.value)}
                            className={getLinkInputClass('link')}
                            placeholder={`https://tickets.fairfest.com/e/reconnect_${eventId || ''}?r=`}
                        />
                    </FormField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <FormField label="Amount" description="Sent to the survey with each invitee from this link. Leave empty to send no amount.">
                        <input
                            type="number"
                            value={item.amount ?? ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'amount', e.target.value === '' ? '' : Number(e.target.value))}
                            className={getLinkInputClass('amount')}
                            placeholder="e.g. 500"
                            min={0}
                            step="any"
                        />
                    </FormField>
                </div>

                <div className="mt-4">
                    <SettingsToggleRow
                        title="Complementary"
                        description="Mark this link as complementary access."
                        name={`is_complementary_${index}`}
                        checked={!!item.is_complementary}
                        isModified={isInviteeLinkModified(index, 'is_complementary')}
                        onChange={(e) => handleInviteeLinkChange(index, 'is_complementary', e.target.checked)}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <FormField label="Limit Mode" description="How invitee limits are calculated">
                        <select
                            value={item.limit_mode || ''}
                            onChange={(e) => handleInviteeLinkChange(index, 'limit_mode', e.target.value)}
                            className={getLinkInputClass('limit_mode')}
                        >
                            {LIMIT_MODES.map(({ value, label }) => (
                                <option key={value || 'none'} value={value}>{label}</option>
                            ))}
                        </select>
                    </FormField>

                    {item.limit_mode === 'fixed' && (
                        <FormField label="Invitee Limit" description="Fixed maximum invitees">
                            <input
                                type="number"
                                value={item.invitee_limit ?? ''}
                                onChange={(e) => handleInviteeLinkChange(index, 'invitee_limit', e.target.value === '' ? '' : Number(e.target.value))}
                                className={getLinkInputClass('invitee_limit')}
                                placeholder="5"
                                min={0}
                            />
                        </FormField>
                    )}

                    {item.limit_mode === 'formula' && (
                        <FormField label="Invitee Limit Formula" description="Formula divisor / multiplier for invitee quota">
                            <input
                                type="number"
                                value={item.invitee_limit_formula ?? ''}
                                onChange={(e) => handleInviteeLinkChange(index, 'invitee_limit_formula', e.target.value === '' ? '' : Number(e.target.value))}
                                className={getLinkInputClass('invitee_limit_formula')}
                                placeholder="10"
                                min={0}
                            />
                        </FormField>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ComplimentaryInviteeLinkItem;
