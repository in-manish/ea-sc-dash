import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Mail } from 'lucide-react';

const TEMPLATE_TYPE = 'exhibitor_setup_checklist_reminder';

function templatesUrl(eventId, returnTo, create) {
  const params = new URLSearchParams({ tab: 'email', email_tab: 'templates' });
  if (create) {
    params.set('create_type', TEMPLATE_TYPE);
    params.set('return_to', returnTo);
  }
  return `/event/${eventId}/communication?${params.toString()}`;
}

/**
 * Reminder email template state for this event. No template (or inactive) = no
 * reminders go out. Also warns when the portal base URL is empty (no CTA links).
 */
export default function ChecklistReminderTemplateStatus({ eventId, settings }) {
  const location = useLocation();
  const template = settings.reminder_template;
  const returnTo = `${location.pathname}${location.search}`;
  const ready = template?.isActive;

  return (
    <div className="space-y-2 mb-5">
      <div
        className={`flex items-start gap-2 text-sm rounded-md border px-3 py-2 ${
          ready ? 'bg-green-50 border-green-100 text-green-800' : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}
      >
        {ready ? <CheckCircle2 size={16} className="mt-0.5" /> : <Mail size={16} className="mt-0.5" />}
        <div className="min-w-0">
          {template ? (
            <p className="m-0">
              Email template {ready ? 'active' : 'inactive — reminders will not be sent'}:{' '}
              <span className="font-medium">{template.subject || '(no subject)'}</span>
            </p>
          ) : (
            <p className="m-0">
              No reminder email template for this event. It is created automatically when you
              enable reminders and save, or create it now.
            </p>
          )}
          <Link
            to={templatesUrl(eventId, returnTo, !template)}
            className="text-xs font-medium text-accent hover:underline"
          >
            {template ? 'Edit in Communication → Email templates' : 'Create template'}
          </Link>
        </div>
      </div>
      {settings.enabled && !settings.portal_base_url?.trim() && (
        <p className="m-0 flex items-start gap-2 text-sm rounded-md border px-3 py-2 bg-amber-50 border-amber-200 text-amber-900">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          Portal base URL is empty — reminder emails will have no step links.
        </p>
      )}
    </div>
  );
}
