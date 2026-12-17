import { useCallback, useEffect, useMemo, useState } from 'react';
import { attendeeApi } from '../api/attendeeApi';
import { normalizeAttendeeForUi } from '../domain/editAttendeeForm';

const FIELDS = ['name', 'email', 'country_code', 'phone_number'];

const toForm = (attendee) =>
    Object.fromEntries(FIELDS.map((key) => [key, attendee?.[key] == null ? '' : String(attendee[key])]));

/**
 * "Edit SnapCard Account" of a linked attendee: name / email / phone, saved through EA to SnapCard
 * (PATCH .../sc-account/, only the changed fields). onSaved gets the updated attendee.
 */
export default function useScAccountEdit({ eventId, uuid, token, attendee, onSaved }) {
    const [form, setForm] = useState(() => toForm(attendee));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        setForm(toForm(attendee));
    }, [attendee]);

    const baseline = useMemo(() => toForm(attendee), [attendee]);
    const changes = useMemo(
        () => Object.fromEntries(FIELDS.filter((key) => form[key].trim() !== baseline[key].trim())
            .map((key) => [key, form[key].trim()])),
        [form, baseline],
    );
    const dirty = Object.keys(changes).length > 0;

    const setField = useCallback((key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setFieldErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
        setNotice('');
    }, []);

    const save = useCallback(async () => {
        if (!dirty) return null;
        const payload = { ...changes };
        if (payload.phone_number && !payload.country_code) payload.country_code = form.country_code.trim();
        setSaving(true);
        setError('');
        setFieldErrors({});
        try {
            const updated = normalizeAttendeeForUi(await attendeeApi.updateScAccount(eventId, uuid, token, payload));
            setNotice('SnapCard account saved.');
            onSaved?.(updated);
            return updated;
        } catch (err) {
            setError(err.message || 'Failed to save the SnapCard account.');
            setFieldErrors(err.fieldErrors || {});
            return null;
        } finally {
            setSaving(false);
        }
    }, [dirty, changes, form, eventId, uuid, token, onSaved]);

    return { form, setField, dirty, saving, error, notice, fieldErrors, save };
}
