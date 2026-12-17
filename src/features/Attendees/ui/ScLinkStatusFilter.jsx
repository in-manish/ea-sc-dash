import { SC_LINK_STATUS_OPTIONS } from '../domain/scLinkStatus';

/** Filter drawer: SnapCard link status (EA filter param `sc_link_status`). */
const ScLinkStatusFilter = ({ value, onChange }) => (
    <div className="flex flex-col gap-2">
        <h4 className="text-xs font-bold text-text-tertiary uppercase tracking-wider m-0">SnapCard link</h4>
        <select
            className="w-full py-2.5 px-3.5 border border-border rounded-md text-sm bg-bg-secondary outline-none"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
        >
            {SC_LINK_STATUS_OPTIONS.map((option) => (
                <option key={option.value || 'all'} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
);

export default ScLinkStatusFilter;
