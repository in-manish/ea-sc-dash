import { CONTACT_CHANGE } from '../domain/editAttendeeForm';

const OPTIONS = [
  {
    value: CONTACT_CHANGE.CORRECT,
    label: 'Same person: fix the email / phone',
    hint: 'Updates this person in SnapCard. Not allowed if they verified the old value.',
  },
  {
    value: CONTACT_CHANGE.RELINK,
    label: 'Different person',
    hint: 'Links this badge to the owner of the new email / phone (created if new).',
  },
];

/** Shown when a SnapCard-linked attendee's email or phone is edited. */
const ContactChangeChoice = ({ value, onChange, error }) => (
  <div className="border border-border rounded-md p-3 space-y-2 bg-bg-secondary">
    <p className="text-sm font-medium text-text-primary">
      This attendee is linked to SnapCard. Who is the new email / phone for?
    </p>
    {OPTIONS.map((option) => (
      <label key={option.value} className="flex items-start gap-2 cursor-pointer">
        <input
          type="radio"
          name="contact_change"
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
          className="mt-1"
        />
        <span>
          <span className="block text-sm text-text-primary">{option.label}</span>
          <span className="block text-xs text-text-tertiary">{option.hint}</span>
        </span>
      </label>
    ))}
    {error && <p className="text-xs text-status-danger">{error}</p>}
  </div>
);

export default ContactChangeChoice;
