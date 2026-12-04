import React, { useState } from 'react';
import { Loader2, ShieldCheck, X, XCircle, FileText, ExternalLink } from 'lucide-react';
import { getPaymentProofUrl, canVerifyOfflinePayment, isPdfUrl, validateProofFile } from '../domain/offlinePaymentVerification';
import ProofAttachField from './ProofAttachField';

function ProofPreview({ url }) {
  if (!url) {
    return (
      <div className="text-xs text-amber-700 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
        The exhibitor has not uploaded payment proof. Attach a supporting document below to verify.
      </div>
    );
  }
  if (isPdfUrl(url)) {
    return (
      <a href={url} target="_blank" rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
        <FileText size={16} /> Open payment proof (PDF) <ExternalLink size={12} />
      </a>
    );
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" className="block">
      <img src={url} alt="Payment proof"
        className="w-full max-h-64 object-contain rounded-lg border border-border bg-bg-secondary" />
      <span className="mt-1 inline-flex items-center gap-1 text-xs text-accent hover:underline">
        Open full size <ExternalLink size={11} />
      </span>
    </a>
  );
}

function OrderSummary({ order, currency }) {
  const amount = currency === 'USD'
    ? (order.total_amount_usd?.formatted || order.total_amount?.formatted)
    : order.total_amount?.formatted;
  return (
    <div className="grid grid-cols-2 gap-2 text-sm bg-bg-secondary rounded-lg p-3 border border-border/50">
      <span className="text-text-muted">Order</span>
      <span className="font-mono text-right">{order.id}</span>
      <span className="text-text-muted">Company</span>
      <span className="text-right">{order.company?.company_name || 'N/A'}</span>
      <span className="text-text-muted">Amount</span>
      <span className="text-right font-medium">{amount || '—'}</span>
      <span className="text-text-muted">Status</span>
      <span className="text-right capitalize">{order.status?.replace('_', ' ')}</span>
    </div>
  );
}

/** Organizer confirms an offline payment (optionally attaching proof) and marks the order paid. */
export default function VerifyOfflinePaymentModal({ order, currency, submitting, error, onClose, onSubmit }) {
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState(null);
  if (!order) return null;
  const proofUrl = getPaymentProofUrl(order);
  const fileError = validateProofFile(file);
  const allowed = canVerifyOfflinePayment(order, file) && !fileError;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-start z-[60] p-4 sm:p-8 overflow-y-auto"
      onClick={onClose}>
      <div className="bg-bg-primary rounded-2xl shadow-2xl w-full max-w-lg border border-border"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="text-base font-semibold flex items-center gap-2">
            <ShieldCheck size={18} className="text-green-600" /> Verify offline payment
          </h3>
          <button className="p-1.5 rounded-lg hover:bg-bg-secondary text-text-muted" onClick={onClose} disabled={submitting}>
            <X size={18} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <OrderSummary order={order} currency={currency} />
          <div>
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">Current payment proof</span>
            <ProofPreview url={proofUrl} />
          </div>
          <ProofAttachField file={file} hasExistingProof={Boolean(proofUrl)} disabled={submitting}
            error={fileError} onChange={setFile} />
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Notes (optional)</span>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} disabled={submitting}
              placeholder="e.g. Bank transfer UTR 1234, received 02 Dec"
              className="w-full rounded-lg border border-border bg-bg-primary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </label>
          {error && (
            <div className="bg-red-500/10 text-red-700 p-2.5 rounded-lg border border-red-500/30 text-xs flex items-start gap-2">
              <XCircle size={14} className="mt-0.5 flex-shrink-0" /><span>{error}</span>
            </div>
          )}
          <p className="text-xs text-text-muted">
            Verifying sets the order to <b>paid</b> and marks it verified. This cannot be undone from here.
          </p>
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button className="btn btn-secondary" onClick={onClose} disabled={submitting}>Cancel</button>
          <button onClick={() => onSubmit({ notes, file })} disabled={submitting || !allowed}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-600/50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-semibold">
            {submitting ? <Loader2 size={14} className="animate-spin" /> : <ShieldCheck size={14} />}
            {submitting ? 'Verifying…' : 'Verify payment'}
          </button>
        </div>
      </div>
    </div>
  );
}
