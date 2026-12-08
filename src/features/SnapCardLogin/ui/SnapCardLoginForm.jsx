import React, { useState } from 'react';
import { ArrowRight, KeyRound, Loader2 } from 'lucide-react';
import { useSnapCardLogin } from '../hooks/useSnapCardLogin';

/** Email / mobile → SnapCard code → EA session. onSignedIn(user, eaToken). */
const SnapCardLoginForm = ({ onSignedIn }) => {
  const [contact, setContact] = useState('');
  const [otp, setOtp] = useState('');
  const { otpSent, setOtpSent, loading, error, sendCode, signIn } = useSnapCardLogin(onSignedIn);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otpSent) signIn(contact, otp);
    else sendCode(contact);
  };

  const spinner = <Loader2 className="spinner" />;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-50 text-danger p-3 rounded-md text-sm border border-red-100">{error}</div>
      )}
      {!otpSent ? (
        <div className="input-group">
          <label className="input-label">SnapCard email or mobile number</label>
          <input
            className="input-field"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="name@company.com"
            required
            autoFocus
          />
        </div>
      ) : (
        <div className="input-group">
          <label className="input-label">Code sent to {contact}</label>
          <input
            className="input-field"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            required
            autoFocus
          />
        </div>
      )}
      <div className="flex justify-between items-center">
        {otpSent ? (
          <button type="button" className="btn btn-ghost" onClick={() => setOtpSent(false)} disabled={loading}>
            Back
          </button>
        ) : <span />}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading && spinner}
          {!loading && !otpSent && <>Send code <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} /></>}
          {!loading && otpSent && <>Sign in <KeyRound size={16} style={{ marginLeft: '0.5rem' }} /></>}
        </button>
      </div>
    </form>
  );
};

export default SnapCardLoginForm;
