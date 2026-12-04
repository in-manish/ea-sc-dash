import { useCallback, useState } from 'react';
import { pocLoginApi } from '../api/pocLoginApi';

/** Load and edit an exhibitor POC's portal login (email, phone, name). */
export default function usePocLogin({ eventId, token, badgeId }) {
    const [form, setForm] = useState({ email: '', phone_number: '', country_code: '', name: '' });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [success, setSuccess] = useState('');

    const load = useCallback(async () => {
        if (!eventId || !token || !badgeId) return;
        setLoading(true);
        setError('');
        setSuccess('');
        setFieldErrors({});
        try {
            const data = await pocLoginApi.get(eventId, badgeId, token);
            setForm({
                email: data.user?.email || data.email || '',
                phone_number: data.phone_number || '',
                country_code: data.country_code || '',
                name: data.name || '',
            });
        } catch (err) {
            setError(err.message || 'Failed to load the POC login.');
        } finally {
            setLoading(false);
        }
    }, [eventId, token, badgeId]);

    const save = useCallback(async () => {
        if (!form.email.trim()) {
            setFieldErrors({ email: 'Email is required for the POC login.' });
            return false;
        }
        setSaving(true);
        setError('');
        setSuccess('');
        setFieldErrors({});
        try {
            await pocLoginApi.update(eventId, badgeId, token, {
                email: form.email.trim(),
                phone_number: form.phone_number.trim(),
                country_code: form.country_code,
                name: form.name.trim(),
            });
            setSuccess('POC login updated. The SnapCard link follows the new email.');
            return true;
        } catch (err) {
            setError(err.message || 'Failed to update the POC login.');
            setFieldErrors(err.fields || {});
            return false;
        } finally {
            setSaving(false);
        }
    }, [eventId, token, badgeId, form]);

    const setField = useCallback((key, value) => setForm((prev) => ({ ...prev, [key]: value })), []);

    return { form, setField, load, save, loading, saving, error, fieldErrors, success };
}
