import React, { useEffect, useMemo, useRef } from 'react';
import { Paperclip, FileText, X } from 'lucide-react';
import { PROOF_ACCEPT } from '../domain/offlinePaymentVerification';

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Picks one supporting document (image or PDF) and previews it. */
export default function ProofAttachField({ file, hasExistingProof, disabled, error, onChange }) {
  const inputRef = useRef(null);
  const previewUrl = useMemo(
    () => (file && file.type?.startsWith('image/') ? URL.createObjectURL(file) : null),
    [file],
  );
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const clear = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
        Supporting document {hasExistingProof ? '(optional — replaces current proof)' : '(required)'}
      </span>
      <input ref={inputRef} type="file" accept={PROOF_ACCEPT} className="hidden" disabled={disabled}
        onChange={(e) => onChange(e.target.files?.[0] || null)} />

      {!file ? (
        <button type="button" onClick={() => inputRef.current?.click()} disabled={disabled}
          className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-border rounded-lg py-4 text-sm text-text-secondary hover:border-accent hover:text-accent transition-colors disabled:opacity-50">
          <Paperclip size={16} /> Attach image or PDF (max 10 MB)
        </button>
      ) : (
        <div className="flex items-center gap-3 border border-border rounded-lg p-2.5 bg-bg-secondary">
          {previewUrl
            ? <img src={previewUrl} alt="" className="w-12 h-12 rounded object-cover border border-border" />
            : <FileText size={28} className="text-accent flex-shrink-0" />}
          <div className="min-w-0 flex-1">
            <div className="text-sm truncate">{file.name}</div>
            <div className="text-xs text-text-muted">{formatSize(file.size)}</div>
          </div>
          <button type="button" onClick={clear} disabled={disabled}
            className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted" title="Remove">
            <X size={16} />
          </button>
        </div>
      )}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
