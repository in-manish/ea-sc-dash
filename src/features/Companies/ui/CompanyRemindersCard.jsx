import { useState } from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { useCompanyReminderHistory } from '../hooks/useCompanyReminderHistory';
import CompanyReminderHistoryList from './CompanyReminderHistoryList';

/** Company detail: checklist reminders this company's POC received (collapsed by default). */
export default function CompanyRemindersCard({ eventId, companyId, token }) {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { items, loading, error } = useCompanyReminderHistory({
    eventId,
    companyId: open ? companyId : null,
    token,
    onUnauthorized: logout,
  });

  return (
    <section className="bg-bg-primary border border-border rounded-lg shadow-sm">
      <button
        type="button"
        className="w-full flex items-center justify-between gap-2 px-5 py-3 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <Bell size={16} className="text-accent" />
          Checklist reminders
          {open && !loading && !error && (
            <span className="text-xs font-normal text-text-tertiary">({items.length})</span>
          )}
        </span>
        <ChevronDown
          size={16}
          className={`text-text-tertiary transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-3 border-t border-border">
          <CompanyReminderHistoryList items={items} loading={loading} error={error} />
        </div>
      )}
    </section>
  );
}
