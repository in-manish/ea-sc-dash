import { useState, useCallback, useEffect } from 'react';
import { attendeeApi } from '../api/attendeeApi';
import {
  attendeeToForm,
  isContactLocked,
  buildAttendeePatchPayload,
  validateEditAttendeeForm,
  normalizeAttendeeForUi,
} from '../domain/editAttendeeForm';

export default function useEditAttendee({ eventId, uuid, token, onSaved, onUpdated }) {
  const [form, setForm] = useState(null);
  const [baseline, setBaseline] = useState(null);
  const [loading, setLoading] = useState(Boolean(uuid));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [fieldErrors, setFieldErrors] = useState(null);

  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    if (!eventId || !uuid || !token) return undefined;
    let active = true;
    setLoading(true);
    setLoadError('');
    setError('');
    setFieldErrors(null);
    setForm(null);
    setBaseline(null);

    attendeeApi
      .getAttendee(eventId, uuid, token)
      .then((data) => {
        if (!active) return;
        setBaseline(data);
        setForm(attendeeToForm(data));
      })
      .catch((err) => {
        if (active) setLoadError(err.message || 'Failed to load attendee.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [eventId, uuid, token]);

  /**
   * Remove SnapCard Account, then reload the attendee: the form unlocks (the name becomes an editable
   * override) and onUpdated refreshes the list row; the window stays open.
   */
  const removeScAccount = useCallback(async () => {
    setRemoving(true);
    setError('');
    try {
      await attendeeApi.removeScAccount(eventId, uuid, token);
      const data = await attendeeApi.getAttendee(eventId, uuid, token);
      setBaseline(data);
      setForm(attendeeToForm(data));
      onUpdated?.(normalizeAttendeeForUi(data));
      return true;
    } catch (err) {
      setError(err.message || 'Failed to remove the SnapCard account.');
      return false;
    } finally {
      setRemoving(false);
    }
  }, [eventId, uuid, token, onUpdated]);

  /** SnapCard account saved (ScAccountSection): take its contact into the baseline; badge edits stay. */
  const applyScAccount = useCallback((updated) => {
    setBaseline((prev) => ({ ...prev, ...updated }));
    setForm((prev) => {
      if (!prev) return prev;
      const contact = attendeeToForm(updated);
      return { ...prev, name: contact.name, email: contact.email, country_code: contact.country_code,
        phone_number: contact.phone_number };
    });
    onUpdated?.(updated);
  }, [onUpdated]);

  const setField = useCallback((key, value) => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
    setFieldErrors((prev) => {
      if (!prev || !prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return Object.keys(next).length ? next : null;
    });
  }, []);

  const submit = useCallback(async () => {
    if (!form || !baseline) return null;
    const localError = validateEditAttendeeForm(form, baseline);
    if (localError) {
      setError(localError);
      return null;
    }
    setSaving(true);
    setError('');
    setFieldErrors(null);
    try {
      const updated = await attendeeApi.updateAttendee(
        eventId,
        uuid,
        token,
        buildAttendeePatchPayload(form, baseline),
      );
      const normalized = normalizeAttendeeForUi(updated);
      onSaved?.(normalized);
      return normalized;
    } catch (err) {
      setError(err.message || 'Failed to update attendee.');
      if (err.fieldErrors) setFieldErrors(err.fieldErrors);
      return null;
    } finally {
      setSaving(false);
    }
  }, [eventId, uuid, token, form, baseline, onSaved]);

  return {
    form,
    setField,
    baseline,
    contactLocked: isContactLocked(baseline),
    applyScAccount,
    removeScAccount,
    removing,
    loading,
    saving,
    error,
    loadError,
    fieldErrors,
    submit,
  };
}
